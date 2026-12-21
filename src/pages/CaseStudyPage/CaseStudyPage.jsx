import { useParams } from "react-router-dom";
import PageEditor from "../../sections/pageEditor/PageEditor";
import { useData } from "../../context/DataContext";
import { caseStudyPage } from "../../data/caseStudies";
import { siteSlug } from "../../utils/format";
import ErrorPage from "../ErrorPage/ErrorPage";

export default function CaseStudyPage() {
  const { slug } = useParams();
  const { db, categoryById } = useData();
  const project = db.projects.find((p) => siteSlug(p) === slug);
  if (!project) return <ErrorPage />;
  return <PageEditor key={slug} page={caseStudyPage(project, categoryById[project.category_id])} />;
}
