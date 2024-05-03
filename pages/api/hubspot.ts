import { NextApiRequest, NextApiResponse } from "next"


export default async function hubspot(req: NextApiRequest, res: NextApiResponse) {
    const hubspot = require('@hubspot/api-client')
    const hubspotClient = new hubspot.Client({ accessToken: process.env.HUBSPOT_ACCESS_TOKEN })
    const body = JSON.parse(req.body)
    const contactObj = {
        properties: {
            firstname: body.firstName,
            lastname: body.lastName,
            email: body.email,
            phone: body.phoneNumber,
            company: body.organisationName,
            jobtitle: body.jobTitle
        },
    };

    hubspotClient.crm.contacts.basicApi.create(contactObj).then((response: any) => {
        res.status(200).json({ response: response });
    }
    ).catch((error: any) => {
        res.status(400).json({ error: error });
    }) 
}
