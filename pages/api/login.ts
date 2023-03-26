import type { User } from './user'

import { Octokit } from 'octokit'
import { withIronSessionApiRoute } from 'iron-session/next'
import { sessionOptions } from 'lib/session'
import { NextApiRequest, NextApiResponse } from 'next'
const octokit = new Octokit()

// const { username, password } = req.body
// console.log("in loginRoute", username)
// try {

//     const response = await fetch(`${API_URL}/auth/login`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'accept': 'application/json' },
//         body: new URLSearchParams({
//             username: username,
//             password: 'password',
//         })
//     })
//     const data = await response.json()
//     console.log("response data: ", data)
//     console.log("req.session: ", req.session)
//     if (!response.ok) {
//         const user = { isLoggedIn: true, login: 'tsatsi.mahase@gmail.com', avatarUrl: 'thirteen.svg' } as User
//         // req.session.user = user;
//         await req.session.save();
//         res.json(user);
//     } else {
//         throw new Error(data.message)
//     }

// } catch (error) {
//     console.error(error)
//     res.status(500).json({ error: 'Internal server error' })
// }

async function loginRoute(req: NextApiRequest, res: NextApiResponse) {
  const { username } = await req.body

  try {
    const response = await fetch(`http://127.0.0.1:8000/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'accept': 'application/json' },
      body: new URLSearchParams({
        username: username,
        password: 'password',
      })
    })
    const data = await response.json()
    console.log("response data: ", data)
    // const {
    //   data: { login, avatar_url },
    // } = await octokit.rest.users.getByUsername({ username })

    const user = { isLoggedIn: true, login: username, avatarUrl: "" } as User
    req.session.user = user
    await req.session.save()
    res.json(user)
  } catch (error) {
    res.status(500).json({ message: (error as Error).message })
  }
}

export default withIronSessionApiRoute(loginRoute, sessionOptions)
