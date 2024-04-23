import { NextApiRequest, NextApiResponse } from 'next'

export type User = {
  isLoggedIn: boolean
  login: string
  avatarUrl: string
}

async function userRoute(req: NextApiRequest, res: NextApiResponse<User>) {

}
