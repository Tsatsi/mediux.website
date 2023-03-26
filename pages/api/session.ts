import { withIronSessionApiRoute } from 'iron-session/next'
import { NextApiRequest, NextApiResponse } from 'next';
import { sessionOptions } from 'lib/session'


const VALID_EMAIL = "test@gmail.com";
const VALID_PASSWORD = "password";

// export default withIronSessionApiRoute(sessionRoute, sessionOptions)

async function sessionRoute(req: NextApiRequest, res: NextApiResponse) {
    const { username, password } = req.body;
    console.log("before verification request")
    console.log("email: ", username)
    console.log("password: ", password)
    if (username === VALID_EMAIL && password === VALID_PASSWORD) {
        console.log("session request")
        req.session.user = {
            login: username,
            avatarUrl: "",
            isLoggedIn: true,
        };
        await req.session.save();
        console.log("req.session: ", req.session)
        res.json({ isLoggedIn: true });
    } else {
        res.status(401).json({ isLoggedIn: false });
    }
}

export default withIronSessionApiRoute(sessionRoute, sessionOptions)
