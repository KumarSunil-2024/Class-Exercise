import { useState } from "react";

function withLoading(Component) {
  return function WrappedComponent(props) {
    const [loading, setLoading] = useState(false);

    return (
      <>
        {loading && <h3>Loading...</h3>}
        <Component {...props} loading={loading} setLoading={setLoading} />
      </>
    );
  };
}

export default withLoading;