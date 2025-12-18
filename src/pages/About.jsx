import {Link, Outlet } from "react-router-dom";

const About = () => {
    return (
        <div>
            <h1>About Page</h1>
            <Link to="settings">Go To Settings</Link>
            <hr />
            <Outlet />
        </div>
    );
};

export default About;