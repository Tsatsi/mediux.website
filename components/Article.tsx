import insightsData from "data/insights.json"
interface insightsData {
    title: string;
    description: string;
    image?: string;
    author?: string;
    date?: string;
}
export default function Article() {
    return (
        <div className="w-11/12 lg:w-[657px] mt-5">
            {insightsData.map((data: insightsData) => {
                return (
                    <div id={data.title} className="mt-5 lg:mt-20" >
                        <h1 className="font-bold text-xl mb-4 lg:text-4xl lg:w-8/12">
                            {data.title}
                        </h1>
                        <article>{data.description}</article>
                    </div>
                )
            })}
        </div>
    )

}