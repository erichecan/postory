import type { Metadata } from "next";
import { Meetup } from "@/components/agency-pages/meetup";

export const metadata: Metadata = {
  title: "线下聚会｜Postory 多伦多小老板见面会",
  description: "多伦多本地小老板线下聚会：门票 $30，报名后会前给你做好一页网站，现场能打开用。先留报名意向，日期定了邮件通知。",
  alternates: { canonical: "https://postory.ca/meetup" },
};

export default Meetup;
