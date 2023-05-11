import Navbar from "components/Navbar";
import Subscribe from "components/Subscribe";
import Footer from "components/Footer";
import Article from "components/Article";
import { MDXRemote } from 'next-mdx-remote/rsc';

export default function Blog(data: any) {
    const articleData = data.data.attributes
    return (
        <>
            <section>
                <Navbar />
            </section>
            <section className="flex justify-center">
                <Article articleData={articleData} />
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
        const response = await fetch(`${process.env.API_URL}/api/posts/${id}`);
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
