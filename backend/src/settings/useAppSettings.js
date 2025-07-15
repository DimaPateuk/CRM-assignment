const useAppSettings = () => {
  let settings = {};
  settings['costo_app_email'] = 'noreply@costoapp.com';
  settings['costo_base_url'] = 'https://cloud.costoapp.com';
  return settings;
};

module.exports = useAppSettings;
