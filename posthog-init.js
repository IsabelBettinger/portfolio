(function initializePostHog() {
  const token = window.POSTHOG_PROJECT_TOKEN;
  const host = window.POSTHOG_HOST;

  if (!token || !host) {
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      if (!token) {
        console.error('POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once POSTHOG_PROJECT_TOKEN is configured');
      }
      if (!host) {
        console.error('POSTHOG_HOST variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once POSTHOG_HOST is configured');
      }
    }
    return;
  }

  !function (document, posthog) {
    let script;
    let firstScript;
    let methodIndex;
    const methods = 'init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagResult isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug'.split(' ');

    if (posthog.__SV) return;
    window.posthog = posthog;
    posthog._i = [];
    posthog.init = function (projectToken, config, name) {
      function addMethod(target, method) {
        target[method] = function () {
          target.push([method].concat(Array.prototype.slice.call(arguments, 0)));
        };
      }

      script = document.createElement('script');
      script.type = 'text/javascript';
      script.crossOrigin = 'anonymous';
      script.async = true;
      script.src = config.api_host.replace('.i.posthog.com', '-assets.i.posthog.com') + '/static/array.js';
      firstScript = document.getElementsByTagName('script')[0];
      firstScript.parentNode.insertBefore(script, firstScript);

      const instance = name ? posthog[name] = [] : posthog;
      instance.people = instance.people || [];
      for (methodIndex = 0; methodIndex < methods.length; methodIndex += 1) {
        addMethod(instance, methods[methodIndex]);
      }
      posthog._i.push([projectToken, config, name]);
    };
    posthog.__SV = 1;
  }(document, window.posthog || []);

  window.posthog.init(token, {
    api_host: host,
    defaults: '2026-08-30',
    capture_exceptions: true,
    logs: {
      serviceName: 'portfolio-web'
    }
  });
}());
