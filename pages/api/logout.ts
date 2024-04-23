
import { NextApiRequest, NextApiResponse } from 'next'
import type { User } from 'pages/api/user'

function logoutRoute(req: NextApiRequest, res: NextApiResponse<User>) {
  res.json({ isLoggedIn: false, login: '', avatarUrl: '' })
}
