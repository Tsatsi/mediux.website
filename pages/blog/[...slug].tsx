import NavigationBar from "components/NavigationBar";
import Subscribe from "components/Subscribe";
import Footer from "components/Footer";
import Article from "components/Article";
import Head from "next/head";

export default function Blog({ data }: any) {
    return (
        <>
            <Head>
                <title>Blog</title>
            </Head>
            <section>
                <NavigationBar />
            </section>
            <section className="flex justify-center">
                <Article blogArticle={data} />
            </section>
            <section>
                <Subscribe />
            </section>
            <section id="number">
                <Footer />
            </section>
        </>
    )
}


export async function getServerSideProps(context: any) {
    try {
        const { query } = context;
        const { id } = query
        const response = await fetch(`${process.env.CMS_API_URL}/api/blog-posts/${id}`);
        const jsonResponse = await response.json();
        return {
            props: {
                data: jsonResponse.data
            }
        }
    }
    catch (error) {
        return {
            props: {
                data: null
            }
        }
    }

}
