import CourseClient from "./CourseClient";

export async function generateStaticParams() {
  return [
    { id: 'personal-tax-recorded' },
    { id: 'corporate-vat-advisory' },
    { id: 'accounting-for-lawyers' },
  ];
}

export default async function Page({ params }) {
  const { id } = await params;
  return <CourseClient id={id} />;
}
