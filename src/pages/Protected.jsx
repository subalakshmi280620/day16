const Protected = () => {
  const isLoggedIn = false; // change to true to allow access

  if (!isLoggedIn) {
    return <h2> Access Denied</h2>;
  }

  return <h2>Welcome to Protected Page</h2>;
};

export default Protected;
