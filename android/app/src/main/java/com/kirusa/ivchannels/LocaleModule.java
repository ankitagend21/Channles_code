package com.kirusa.ivchannels;

import android.content.res.Configuration;
import android.os.Build;
import android.util.Log;

import androidx.annotation.NonNull;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.Promise;

import java.util.Locale;

public class LocaleModule extends ReactContextBaseJavaModule {

    public LocaleModule(ReactApplicationContext reactContext) {
        super(reactContext);
    }

    @NonNull
    @Override
    public String getName() {
        return "LocaleModule"; // This name is used to access the module in JavaScript
    }

    @ReactMethod
    public void getDeviceLocale(Promise promise) {
        try {
            Locale locale = Locale.getDefault();
            String localeString = locale.getCountry();
            promise.resolve(localeString);
//            return locale.getCountry();
//
        } catch (Exception e) {
            Log.e("LocaleModule", "Error fetching locale: ", e);
            promise.reject("ERROR", "Unable to fetch device locale.");
        }
    }
}
