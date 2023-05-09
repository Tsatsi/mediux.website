import insightsData from "data/insights.json"
interface insightsData {
    title: string;
    description: string;
    image?: string;
    author?: string;
    date?: string;
}

const articleContent = `<h1>This is the title</><p>This is the body</p>`
export default function Article(articleData: any) {
    console.log(articleData.articleData.title)
    return (
        <div className="w-11/12 lg:w-[657px] mt-5">
            <article dangerouslySetInnerHTML={{ __html: articleData.articleData.description }} />
        </div>
    )

}