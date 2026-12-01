'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  TRAINING_CATEGORIES,
  TRAINING_COURSES,
  type TrainingCourseItem,
} from '@/lib/site-data';

export function TrainingSectionClient({
  courses = TRAINING_COURSES,
}: {
  courses?: TrainingCourseItem[];
}) {
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const filtered =
    activeFilter === 'All'
      ? courses
      : courses.filter((c) => c.category === activeFilter);

  return (
    <>
      <div className="training-filter-bar reveal-up" id="tf-bar">
        {TRAINING_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`filter-btn${activeFilter === cat ? ' active' : ''}`}
            onClick={() => setActiveFilter(cat)}
          >
            {cat === 'All' ? 'All Courses' : cat}
          </button>
        ))}
      </div>

      <div className="course-grid reveal-up" id="course-container">
        {filtered.map((course, idx) => (
          <div key={`${course.id}-${idx}`} className="course-card">
            <div className="course-media">
              <img src={course.image} alt={course.title} loading="lazy" />
            </div>
            <div className="course-body">
              <div className="course-meta-tags">
                <span className="course-pill blue">{course.category}</span>
                <span className="course-pill green">{course.mode}</span>
              </div>
              <h3>{course.title}</h3>
              <p>
                Intensive implementation, compliance auditing, and case study
                simulation. Duration: {course.duration}.
              </p>
              <div className="course-footer">
                <span className="course-rating">{course.rating}</span>
                <Link
                  className="btn btn-outline btn-sm"
                  href={`/courses/${course.id}`}
                >
                  Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
