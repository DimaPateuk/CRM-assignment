const useDate = ({ settings }) => {
  const { costo_app_date_format } = settings;

  const dateFormat = costo_app_date_format;

  return {
    dateFormat,
  };
};

module.exports = useDate;
