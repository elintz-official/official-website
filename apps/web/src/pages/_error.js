import Error from "next/error";

export default function ErrorPage(props) {
  return <Error statusCode={props.statusCode} />;
}

ErrorPage.getInitialProps = ({ res, err }) => ({
  statusCode: res?.statusCode || err?.statusCode || 500
});
