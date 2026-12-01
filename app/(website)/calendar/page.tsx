import React from 'react';
import Link from 'next/link';
import { getDynamicCourses } from '@/lib/cms-data';
import {
  ExecutiveCtaSection,
  PageHeaderTemplate,
} from '@/components/website/sections';

export const revalidate = 0;

export default async function CalendarPage() {
  const courses = await getDynamicCourses();

  return (
    <PageHeaderTemplate
      title="Training Calendar 2026-2027"
      subtitle="Upcoming accredited auditor courses and corporate workshop schedules."
      breadcrumb="Training"
      breadcrumbHref="/training"
    >
      <section className="sec">
        <div className="w">
          <div className="sec-head reveal-up">
            <div className="eyebrow">COHORT SCHEDULE</div>
            <h2>Upcoming Lead Auditor Sessions</h2>
            <p>Reserve your place in upcoming accredited training cohorts.</p>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Course Title</th>
                  <th>Accreditation Scope</th>
                  <th>Delivery Mode</th>
                  <th>Dates</th>
                  <th>Enrollment</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((c) => (
                  <tr key={c.id}>
                    <td>
                      <strong>{c.title}</strong>
                    </td>
                    <td>
                      <span className="course-pill blue">{c.category}</span>
                    </td>
                    <td>{c.mode}</td>
                    <td>Nov / Dec 2026</td>
                    <td>
                      <Link
                        className="btn btn-outline btn-sm"
                        href={`/courses/${c.id}`}
                      >
                        Enroll Now
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <ExecutiveCtaSection />
    </PageHeaderTemplate>
  );
}
