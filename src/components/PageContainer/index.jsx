import { Helmet } from 'react-helmet';


const PageContainer = ({
  title,
  description,
  children,
}) => (
  <>
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
    </Helmet>
    {children}
  </>
);

export default PageContainer;
