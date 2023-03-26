import type { User } from './user'

import { withIronSessionApiRoute } from 'iron-session/next'
import { sessionOptions } from 'lib/session'
import { NextApiRequest, NextApiResponse } from 'next'

const API_URL = process.env.API_URL;

async function loginRoute(req: NextApiRequest, res: NextApiResponse) {
  const { username } = await req.body
  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'accept': 'application/json' },
      body: new URLSearchParams({
        username: username,
        password: 'password',
      })
    })
    const data = await response.json()
    const user = { isLoggedIn: true, login: username, avatarUrl: "" } as User
    req.session.user = user
    await req.session.save()
    res.json(user)
  } catch (error) {
    res.status(500).json({ message: (error as Error).message })
  }
}

export default withIronSessionApiRoute(loginRoute, sessionOptions)
