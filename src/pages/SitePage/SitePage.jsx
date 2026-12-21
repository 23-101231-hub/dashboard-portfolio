import { useParams } from "react-router-dom";
import PageEditor from "../../sections/pageEditor/PageEditor";
import { findPage } from "../../data/sitePages";
import ErrorPage from "../ErrorPage/ErrorPage";

export default function SitePage() {
  const { slug } = useParams();
  const page = findPage(slug);
  return page ? <PageEditor key={slug} page={page} /> : <ErrorPage />;
}
