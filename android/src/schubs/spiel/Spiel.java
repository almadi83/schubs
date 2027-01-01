package schubs.spiel;

import android.app.Activity;
import android.os.Bundle;
import android.view.View;
import android.view.WindowManager;
import android.webkit.*;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.util.Collections;

/** Zeigt das Spiel aus den mitgelieferten Dateien. Der Spielstand liegt im eigenen Speicher der App. */
public class Spiel extends Activity {
  private static final String SEITE = "https://schubs.invalid/";
  private WebView web;
  private Neues neues;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    neues = new Neues(this);
    web = new WebView(this);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setMediaPlaybackRequiresUserGesture(false);
    s.setTextZoom(100); s.setAllowFileAccess(false); s.setAllowContentAccess(false);
    web.setOverScrollMode(View.OVER_SCROLL_NEVER); web.setBackgroundColor(0xffbfe3ff);
    web.setWebViewClient(new Dateien(this));
    setContentView(web);
    web.loadUrl(SEITE);
  }

  // static, weil Googles d8 an inneren Klassen aus Java 21 scheitert
  private static final class Dateien extends WebViewClient {
    final Spiel app;
    Dateien(Spiel a) { app = a; }
    @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) { return app.datei(r.getUrl().toString()); }
    @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { return !r.getUrl().toString().startsWith(SEITE); }
    @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { app.recreate(); return true; }
  }

  private WebResourceResponse datei(String url) {
    String p = url.startsWith(SEITE) ? url.substring(SEITE.length()).split("[?#]")[0] : "fehlt";
    if (p.isEmpty()) p = "index.html";
    try {
      return new WebResourceResponse(typ(p), p.endsWith("png") || p.endsWith("woff2") || p.endsWith("ico") ? null : "utf-8", 200, "OK",
        Collections.singletonMap("Cache-Control", "no-store"), neues.datei(p));
    } catch (IOException e) {
      return new WebResourceResponse("text/plain", "utf-8", 404, "Fehlt", Collections.<String, String>emptyMap(), new ByteArrayInputStream(new byte[0]));
    }
  }

  private static String typ(String p) {
    if (p.endsWith(".js") || p.endsWith(".mjs")) return "text/javascript";
    if (p.endsWith(".html")) return "text/html";
    if (p.endsWith(".css")) return "text/css";
    if (p.endsWith(".png")) return "image/png";
    if (p.endsWith(".woff2")) return "font/woff2";
    if (p.endsWith(".ico")) return "image/x-icon";
    return "application/json";
  }

  @SuppressWarnings("deprecation")
  @Override public void onWindowFocusChanged(boolean da) {
    super.onWindowFocusChanged(da);
    if (da) web.setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
      | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
  }
  @Override protected void onPause() { web.onPause(); super.onPause(); }
  @Override protected void onResume() { super.onResume(); web.onResume(); neues.suchen(); }
  @Override public void onBackPressed() { moveTaskToBack(true); }
  @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }
}
