const sources: Record<string, { label: string; url: string }> = {
  'foundation-python-oop': { label: 'Continue with the official Python tutorial', url: 'https://docs.python.org/3/tutorial/' },
  'foundation-dbms-os': { label: 'Read the PostgreSQL SQL tutorial', url: 'https://www.postgresql.org/docs/current/tutorial.html' },
  'fullstack-js': { label: 'Study web fundamentals with MDN', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development' },
  'branch-python-backend': { label: 'Build your first API with the FastAPI tutorial', url: 'https://fastapi.tiangolo.com/tutorial/' },
  'fullstack-java': { label: 'Practise Core Java with the official learning guide', url: 'https://dev.java/learn/' },
  'ai-ml': { label: 'Work through Google’s Machine Learning Crash Course', url: 'https://developers.google.com/machine-learning/crash-course' },
  'cybersecurity': { label: 'Review defensive application security guidance from OWASP', url: 'https://cheatsheetseries.owasp.org/' },
  'cloud-devops': { label: 'Practise container basics with Docker Get Started', url: 'https://docs.docker.com/get-started/' },
  'system-design': { label: 'Read Google’s Site Reliability Engineering book', url: 'https://sre.google/sre-book/table-of-contents/' },
  'big-data': { label: 'Start with the Apache Spark quick start', url: 'https://spark.apache.org/docs/latest/quick-start.html' },
  'network-security': { label: 'Study networking fundamentals with Cisco Networking Academy', url: 'https://www.netacad.com/courses/networking-basics' },
  'hr-behavioral': { label: 'Review the STAR interview method', url: 'https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method' },
  'service-desk-itsm': { label: 'Learn the ServiceNow platform', url: 'https://www.servicenow.com/services/training-and-certification.html' },
};

export function handbookReadingSource(slug: string) {
  return sources[slug];
}
