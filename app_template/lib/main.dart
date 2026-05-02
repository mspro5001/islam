import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart' show rootBundle;
import 'package:http/http.dart' as http;
import 'package:google_mobile_ads/google_mobile_ads.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  MobileAds.instance.initialize();
  runApp(const OtaAppWrapper());
}

class OtaAppWrapper extends StatefulWidget {
  const OtaAppWrapper({Key? key}) : super(key: key);

  @override
  State<OtaAppWrapper> createState() => _OtaAppWrapperState();
}

class _OtaAppWrapperState extends State<OtaAppWrapper> {
  bool _isLoading = true;
  Map<String, dynamic> _configData = {};

  @override
  void initState() {
    super.initState();
    _loadConfig();
  }

  Future<void> _loadConfig() async {
    Map<String, dynamic> localConfig = {};
    
    try {
      final String response = await rootBundle.loadString('assets/config.json');
      localConfig = json.decode(response);
    } catch (e) {
      debugPrint("Error loading local config");
    }

    try {
      String serverUrl = localConfig['serverUrl'] ?? "";
      if (serverUrl.isNotEmpty && !serverUrl.startsWith('https://')) {
        serverUrl = 'https://' + serverUrl.replaceAll(RegExp(r'^http://'), '');
      }
      String appId = localConfig['appId']?.toString() ?? "1"; 
      
      final url = Uri.parse('$serverUrl/api/v1/app-config/$appId'); 
      
      final response = await http.get(url).timeout(const Duration(seconds: 8));
      if (response.statusCode == 200) {
        final serverConfig = json.decode(response.body);
        _configData = {
          'appName': serverConfig['app_name'] ?? localConfig['appName'],
          'primaryColor': serverConfig['primary_color'] ?? localConfig['primaryColor'],
          'homeTitle': serverConfig['homeTitle'] ?? localConfig['homeTitle'] ?? 'Home',
          'admobId': serverConfig['admob_id'] ?? localConfig['admobId'],
          'logoUrl': serverConfig['logo_url'] ?? localConfig['logoUrl'],
        };
      } else {
        _configData = localConfig; 
      }
    } catch (e) {
      if (kDebugMode) {
        print("Failed to fetch OTA config, using local. Error: $e");
      }
      _configData = localConfig; 
    }

    setState(() {
      _isLoading = false;
    });
  }

  @override
  Widget build(BuildContext context) {
    if (_isLoading) {
      return const MaterialApp(
        home: Scaffold(
          body: Center(
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                const CircularProgressIndicator(),
                const SizedBox(height: 20),
                Text(
                  'Checking for Live Updates...',
                  style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16),
                )
              ],
            ),
          ),
        ),
      );
    }

    return MyApp(config: _configData);
  }
}

class MyApp extends StatelessWidget {
  final Map<String, dynamic> config;

  const MyApp({Key? key, required this.config}) : super(key: key);

  Color _parseColor(String? colorHex) {
    if (colorHex == null || colorHex.isEmpty) return Colors.blue;
    colorHex = colorHex.replaceAll('#', '');
    if (colorHex.length == 6) {
      colorHex = 'FF' + colorHex;
    }
    return Color(int.parse(colorHex, radix: 16));
  }

  @override
  Widget build(BuildContext context) {
    String appName = config['appName'] ?? 'App Template';
    String primaryColorStr = config['primaryColor'] ?? '#2196F3';
    
    return MaterialApp(
      title: appName,
      theme: ThemeData(
        primarySwatch: Colors.blue, 
        primaryColor: _parseColor(primaryColorStr),
        colorScheme: ColorScheme.fromSeed(seedColor: _parseColor(primaryColorStr)),
        useMaterial3: true,
      ),
      home: MyHomePage(
        title: config['homeTitle'] ?? 'Home',
        appName: appName,
        primaryColor: _parseColor(primaryColorStr),
        admobId: config['admobId'],
      ),
    );
  }
}

class MyHomePage extends StatefulWidget {
  final String title;
  final String appName;
  final Color primaryColor;
  final String? admobId;

  const MyHomePage({
    Key? key,
    required this.title,
    required this.appName,
    required this.primaryColor,
    this.admobId,
  }) : super(key: key);

  @override
  State<MyHomePage> createState() => _MyHomePageState();
}

class _MyHomePageState extends State<MyHomePage> {
  BannerAd? _bannerAd;
  bool _isBannerAdLoaded = false;

  @override
  void initState() {
    super.initState();
    _initAd();
  }

  void _initAd() {
    if (widget.admobId != null && widget.admobId!.trim().isNotEmpty) {
      _bannerAd = BannerAd(
        adUnitId: widget.admobId!,
        request: const AdRequest(),
        size: AdSize.banner,
        listener: BannerAdListener(
          onAdLoaded: (ad) {
            if (mounted) {
              setState(() { _isBannerAdLoaded = true; });
            }
          },
          onAdFailedToLoad: (ad, err) {
            debugPrint('Failed to load a banner ad: \${err.message}');
            ad.dispose();
          },
        ),
      )..load();
    }
  }

  @override
  void dispose() {
    _bannerAd?.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text(widget.title),
        backgroundColor: widget.primaryColor,
        foregroundColor: Colors.white,
      ),
      body: Column(
        children: [
          Expanded(
            child: Center(
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: <Widget>[
                  Icon(Icons.cloud_sync, size: 80, color: widget.primaryColor),
                  const SizedBox(height: 20),
                  Text(
                    'Welcome to \${widget.appName}!',
                    style: Theme.of(context).textTheme.headlineMedium,
                    textAlign: TextAlign.center,
                  ),
                  const SizedBox(height: 10),
                  const Text('OTA Synced with Commercial AdMob Engine.'),
                ],
              ),
            ),
          ),
          if (_isBannerAdLoaded && _bannerAd != null)
            SizedBox(
              width: _bannerAd!.size.width.toDouble(),
              height: _bannerAd!.size.height.toDouble(),
              child: AdWidget(ad: _bannerAd!),
            )
        ],
      ),
    );
  }
}
