
import { Octokit } from 'octokit'

import type { Endpoints } from '@octokit/types'
import { NextApiRequest, NextApiResponse } from 'next'

export type Events =
  Endpoints['GET /users/{username}/events']['response']['data']

const octokit = new Octokit()

async function eventsRoute(req: NextApiRequest, res: NextApiResponse<Events>) {


}

