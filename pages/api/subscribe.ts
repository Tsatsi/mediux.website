
const Bearer = "Bearer"
const APIKey = process.env.SENDGRID_API_KEY || ""
const authKey = Bearer.concat(" ", APIKey)

export default function subscribe(req: any, res: any) {
    const body = JSON.parse(req.body);
    fetch("https://api.sendgrid.com/v3/marketing/contacts",
        {
            method: 'PUT',
            mode: 'cors',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': authKey
            },
            body: JSON.stringify({
                list_ids: [],
                contacts:
                    [{
                        alternate_emails: [],
                        email: `${body.email}`,
                        custom_fields: {}
                    }]
            })
        }
    ).then(() => {
        res.status(200).json({ status: 'OK' })
    })
        .catch(err => {
            res.status(err.code).json({ message: `Something went wrong ${err}` })
        });
}