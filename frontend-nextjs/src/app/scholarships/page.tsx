'use client';

import { useState, useMemo, useEffect } from "react";

interface PageData {
  title: string;
  content: string;
  attachments: Array<{ name: string, url: string, description?: string }>;
  structured_data?: Array<Scholarship>;
}

interface Scholarship {
  id: number;
  title: string;
  description: string;
  url: string;
  field: string;
  audience: string;
  scope: string;
}


export default function ScholarshipsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [fieldFilter, setFieldFilter] = useState('all');
  const [audienceFilter, setAudienceFilter] = useState('all');
  const [scopeFilter, setScopeFilter] = useState('all');

  const [pageData, setPageData] = useState<PageData | null>(null);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/pages/scholarships`)
      .then(res => res.json())
      .then(data => setPageData(data))
      .catch(err => console.error(err));
  }, []);

  const filteredScholarships = useMemo(() => {
    const list = pageData?.structured_data || [];
    return list.filter(scholarship => {
      const searchMatch = scholarship.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        scholarship.description.toLowerCase().includes(searchTerm.toLowerCase());
      const fieldMatch = fieldFilter === 'all' || scholarship.field === fieldFilter || scholarship.field === 'all';
      const audienceMatch = audienceFilter === 'all' || scholarship.audience === audienceFilter || scholarship.audience === 'all';
      const scopeMatch = scopeFilter === 'all' || scholarship.scope === scopeFilter;

      return searchMatch && fieldMatch && audienceMatch && scopeMatch;
    });
  }, [searchTerm, fieldFilter, audienceFilter, scopeFilter, pageData]);

  const resetFilters = () => {
    setSearchTerm('');
    setFieldFilter('all');
    setAudienceFilter('all');
    setScopeFilter('all');
  };

  const handleScholarshipClick = (url: string, title: string) => {
    if (url === '#') {
      alert('Please check individual university websites.');
      return;
    }
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-familyhub-orange text-white py-20">
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{pageData?.title || "Scholarship Directory"}</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Find financial support for your educational journey in Canada
          </p>
        </div>
      </section>

      {/* Dynamic Content Section */}
      {pageData?.content && (
        <section className="py-12 bg-white border-b">
          <div className="container mx-auto px-4">
            <div className="prose max-w-4xl mx-auto" dangerouslySetInnerHTML={{ __html: pageData.content }}></div>
          </div>
        </section>
      )}

      {/* Dynamic Attachments Section */}
      {pageData?.attachments && pageData.attachments.length > 0 && (
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Resources & Applications</h2>
              <p className="text-gray-500 max-w-2xl mx-auto">
                Download helpful documents and application forms.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {pageData.attachments.map((file, idx) => (
                <div key={idx} className="bg-white border border-gray-100 rounded-xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 h-full flex flex-col p-8 items-center text-center group">
                  <div className="mb-6">
                    <i className="fas fa-file-alt text-4xl text-familyhub-orange"></i>
                  </div>
                  <h5 className="text-lg font-bold text-gray-800 mb-4 h-14 flex items-center justify-center w-full">
                    {file.name}
                  </h5>
                  <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-grow">
                    {file.description || "Resource Document"}
                  </p>
                  <div className="flex gap-4 w-full justify-center">
                    <a
                      href={file.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-familyhub-orange hover:bg-orange-600 text-white font-bold py-2.5 px-6 rounded-full text-sm transition-colors duration-300 flex-1 max-w-[120px]"
                    >
                      View
                    </a>
                    <a
                      href={file.url}
                      download={file.name}
                      className="bg-familyhub-orange hover:bg-orange-600 text-white font-bold py-2.5 px-6 rounded-full text-sm transition-colors duration-300 flex-1 max-w-[120px]"
                    >
                      Download
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Content */}
      <main className="py-16">
        <div className="container mx-auto px-4">
          {/* Filter Controls */}
          <div className="bg-white p-6 rounded-lg shadow-lg mb-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 items-end">
              <div className="lg:col-span-2">
                <label htmlFor="search-input" className="block text-sm font-semibold text-gray-700 mb-2">
                  Search by Keyword
                </label>
                <input
                  type="text"
                  id="search-input"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-familyhub-orange focus:border-transparent"
                  placeholder="E.g., STEM, leadership, Ottawa..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="field-filter" className="block text-sm font-semibold text-gray-700 mb-2">
                  Field of Study
                </label>
                <select
                  id="field-filter"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-familyhub-orange focus:border-transparent"
                  value={fieldFilter}
                  onChange={(e) => setFieldFilter(e.target.value)}
                >
                  <option value="all">All Fields</option>
                  <option value="stem">STEM</option>
                  <option value="business">Business & Finance</option>
                  <option value="arts">Arts & Humanities</option>
                  <option value="nursing">Nursing</option>
                  <option value="public-service">Public Service</option>
                </select>
              </div>



              <div>
                <label htmlFor="scope-filter" className="block text-sm font-semibold text-gray-700 mb-2">
                  Scope
                </label>
                <select
                  id="scope-filter"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-familyhub-orange focus:border-transparent"
                  value={scopeFilter}
                  onChange={(e) => setScopeFilter(e.target.value)}
                >
                  <option value="all">All Scopes</option>
                  <option value="canada-wide">Canada-Wide</option>
                  <option value="ontario">Ontario</option>
                  <option value="ottawa">Ottawa</option>
                </select>
              </div>

              <div>
                <button
                  onClick={resetFilters}
                  className="w-full bg-familyhub-orange hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-300"
                >
                  Reset Filters
                </button>
              </div>
            </div>
          </div>

          {/* Scholarship Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredScholarships.map((scholarship) => (
              <div
                key={scholarship.id}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full"
              >
                <h3 className="text-xl font-semibold text-familyhub-orange mb-4">
                  {scholarship.title}
                </h3>
                <p className="text-gray-600 text-sm mb-6 flex-grow">
                  {scholarship.description}
                </p>
                <button
                  onClick={() => handleScholarshipClick(scholarship.url, scholarship.title)}
                  className="bg-familyhub-orange hover:bg-orange-600 text-white font-semibold py-2 px-6 rounded-full transition-colors duration-300 inline-flex items-center justify-center"
                >
                  {scholarship.url === '#' ? 'More Info' : 'Visit Website'}
                  <i className="fas fa-external-link-alt ml-2"></i>
                </button>
              </div>
            ))}
          </div>

          {/* No Results Message */}
          {filteredScholarships.length === 0 && (
            <div className="text-center py-16">
              <h3 className="text-2xl font-semibold text-gray-700 mb-4">No Matching Scholarships Found</h3>
              <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
