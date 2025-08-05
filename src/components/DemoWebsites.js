    {/* Demo websites section code
        <div className="mt-24">
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-secondary-dark">Explore Our Demo Websites</h3>
            <p className="mt-4 text-gray-600">See how we can transform your online presence with our industry-specific solutions</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {demoWebsites.map((demo, index) => (
              <div key={demo.title} className="relative">
                <Link 
                  href={demo.url}
                  className="group block"
                  onClick={(e) => toggleDemoBrief(index, e)}
                >
                  <div className="relative overflow-hidden rounded-xl bg-white shadow-lg ring-1 ring-gray-900/5 transition-all duration-300 hover:shadow-xl">
                    <div className="aspect-w-16 aspect-h-9 relative bg-gray-100">
                      <img
                        src={demo.image}
                        alt={demo.title}
                        className="w-full h-48 object-cover rounded-t-lg"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="text-white font-medium">View Demo Brief</span>
                      </div>
                    </div>
                    <div className="p-6">
                      <h4 className="text-xl font-semibold text-secondary-dark mb-2">
                        {demo.title}
                      </h4>
                      <p className="text-gray-600 text-sm mb-4">
                        {demo.description}
                      </p>
                      <ul className="space-y-2">
                        {demo.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center text-sm text-gray-600">
                            <svg className="w-4 h-4 mr-2 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Link>

        
                {expandedDemo === index && (
                  <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
                    <div className="flex items-end sm:items-center justify-center min-h-full p-4 text-center sm:p-0">
                      <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={(e) => toggleDemoBrief(index, e)}></div>

                      <div className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-3xl">
                        <div className="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
                          <div className="sm:flex sm:items-start">
                            <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left w-full">
                              <h3 className="text-2xl font-semibold leading-6 text-secondary-dark mb-4" id="modal-title">
                                {demo.title} Demo Brief
                              </h3>
                              
                              <div className="mt-4 space-y-6">
                                <div>
                                  <h4 className="font-medium text-lg text-secondary-dark mb-2">Overview</h4>
                                  <p className="text-gray-600">{demo.brief.overview}</p>
                                </div>

                                <div>
                                  <h4 className="font-medium text-lg text-secondary-dark mb-2">Key Features</h4>
                                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    {demo.brief.keyFeatures.map((feature, idx) => (
                                      <li key={idx} className="flex items-center text-gray-600">
                                        <svg className="w-4 h-4 mr-2 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        {feature}
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                  <div>
                                    <h4 className="font-medium text-lg text-secondary-dark mb-2">Technologies</h4>
                                    <ul className="space-y-2">
                                      {demo.brief.technologies.map((tech, idx) => (
                                        <li key={idx} className="flex items-center text-gray-600">
                                          <svg className="w-4 h-4 mr-2 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                                          </svg>
                                          {tech}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>

                                  <div>
                                    <h4 className="font-medium text-lg text-secondary-dark mb-2">Benefits</h4>
                                    <ul className="space-y-2">
                                      {demo.brief.benefits.map((benefit, idx) => (
                                        <li key={idx} className="flex items-center text-gray-600">
                                          <svg className="w-4 h-4 mr-2 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                          </svg>
                                          {benefit}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                          <Link
                            href={demo.url}
                            className="inline-flex w-full justify-center rounded-md bg-primary px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary/90 sm:ml-3 sm:w-auto"
                          >
                            Visit Demo
                          </Link>
                          <button
                            type="button"
                            className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto"
                            onClick={(e) => toggleDemoBrief(index, e)}
                          >
                            Close
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div> 

        */}