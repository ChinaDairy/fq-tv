(function () {
  try {
    if (typeof window === 'undefined' || window.__fqTvTizenBrewKeysRegistered) {
      return;
    }
    window.__fqTvTizenBrewKeysRegistered = true;

    var tizenApi = window.tizen;
    var inputDevice = tizenApi && tizenApi.tvinputdevice;
    if (!inputDevice) {
      return;
    }

    var keys = [
      'MediaPlayPause',
      'MediaPlay',
      'MediaPause',
      'MediaStop',
      'MediaRewind',
      'MediaFastForward',
      'ChannelUp',
      'ChannelDown',
      'ColorF0Red',
      'ColorF1Green',
      'ColorF2Yellow',
      'ColorF3Blue'
    ];

    if (typeof inputDevice.registerKey === 'function') {
      for (var i = 0; i < keys.length; i++) {
        try {
          inputDevice.registerKey(keys[i]);
        } catch (e) {}
      }
    } else if (typeof inputDevice.registerKeyBatch === 'function') {
      try {
        inputDevice.registerKeyBatch(keys);
      } catch (e) {}
    }
  } catch (e) {}
})();
