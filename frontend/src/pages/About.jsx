import { Button, Result } from 'antd';

import useLanguage from '@/locale/useLanguage';

const About = () => {
  const translate = useLanguage();
  return (
    <Result
      status="info"
      title={'Costo WholeSales'}
      subTitle={translate('Do you need our service?')}
      extra={
        <>
          <p>
            Website : <a href="https://www.costco.com/">www.costco.com</a>{' '}
          </p>
          <p>
            Map :{' '}
            <a href="https://www.google.com/maps/place/999+Lake+Dr,+Issaquah,+WA+98027/@47.5475907,-122.0527994,15.25z/data=!4m5!3m4!1s0x54906f98ab476b5d:0xe74d9eaff52a16ec!8m2!3d47.548675!4d-122.050648">
              999 Lake Drive, Issaquah, WA 98027
            </a>
          </p>
          <Button
            type="primary"
            onClick={() => {
              window.open(`https://customerservice.costco.com/`);
            }}
          >
            {translate('Contact us')}
          </Button>
        </>
      }
    />
  );
};

export default About;
