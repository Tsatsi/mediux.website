
import { withIronSessionApiRoute } from 'iron-session/next'
import { sessionOptions } from 'lib/session'
import { NextApiRequest, NextApiResponse } from 'next'

const API_URL = process.env.API_URL;

async function loginRoute(req: NextApiRequest, res: NextApiResponse) {
  const { username, password } = await req.body
  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'accept': 'application/json' },
      body: new URLSearchParams({
        username: username,
        password: password,
      })
    })
    const data = await response.json()
    if (!response.ok) {
      return res.status(response.status).json({ message: data.message })
    }
    if (!data.user) {
      throw new Error('No user returned')
    }
    const { user } = data
    req.session.user = user
    await req.session.save()
    res.json(user)
  } catch (error) {
    res.status(500).json({ message: (error as Error).message })
  }
}

export default withIronSessionApiRoute(loginRoute, sessionOptions)
