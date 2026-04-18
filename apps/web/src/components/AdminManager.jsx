"use client";

import { useEffect, useMemo, useState } from "react";
import { adminApi, buildAssetUrl } from "../lib/api";

export function AdminManager({ token, onApplicationsSync }) {
  const initialEventForm = {
    title: "",
    description: "",
    venue: "",
    city: "",
    eventDate: "",
    bannerUrl: "",
    status: "upcoming"
  };
  const initialJobForm = {
    title: "",
    department: "",
    location: "",
    employmentType: "",
    description: "",
    isActive: true
  };
  const initialProductForm = {
    name: "",
    description: "",
    range: "",
    topSpeed: "",
    badge: "New"
  };
  const [eventForm, setEventForm] = useState({
    ...initialEventForm
  });
  const [jobForm, setJobForm] = useState({
    ...initialJobForm
  });
  const [productForm, setProductForm] = useState({
    ...initialProductForm
  });
  const [editingEventId, setEditingEventId] = useState("");
  const [editingProductId, setEditingProductId] = useState("");
  const [activeView, setActiveView] = useState("products");
  const [contacts, setContacts] = useState([]);
  const [events, setEvents] = useState([]);
  const [products, setProducts] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [contactSearch, setContactSearch] = useState("");
  const [applicationFilter, setApplicationFilter] = useState("all");
  const [applicationSearch, setApplicationSearch] = useState("");
  const [reviewSelections, setReviewSelections] = useState({});
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState({
    event: false,
    job: false,
    product: false,
    contacts: false,
    events: false,
    products: false,
    jobs: false,
    applications: false,
    deleteEventId: "",
    deleteProductId: "",
    deleteJobId: "",
    reviewApplicationId: "",
    deleteApplicationId: ""
  });

  const formattedEvents = useMemo(
    () =>
      events.map((event) => ({
        ...event,
        eventDateLabel: new Intl.DateTimeFormat("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric"
        }).format(new Date(event.event_date)),
        updatedAt: new Intl.DateTimeFormat("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit"
        }).format(new Date(event.updated_at || event.created_at))
      })),
    [events]
  );

  const formattedProducts = useMemo(
    () =>
      products.map((product) => ({
        ...product,
        addedAt: new Intl.DateTimeFormat("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit"
        }).format(new Date(product.created_at))
      })),
    [products]
  );

  const formattedJobs = useMemo(
    () =>
      jobs.map((job) => ({
        ...job,
        postedAt: new Intl.DateTimeFormat("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit"
        }).format(new Date(job.created_at))
      })),
    [jobs]
  );

  const formattedContacts = useMemo(
    () =>
      contacts.map((contact) => ({
        ...contact,
        submittedAt: new Intl.DateTimeFormat("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit"
        }).format(new Date(contact.created_at))
      })),
    [contacts]
  );

  const formattedApplications = useMemo(
    () =>
      applications.map((application) => ({
        ...application,
        appliedAt: new Intl.DateTimeFormat("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit"
        }).format(new Date(application.created_at))
      })),
    [applications]
  );

  const filteredContacts = useMemo(() => {
    const normalizedSearch = contactSearch.trim().toLowerCase();

    return formattedContacts.filter((contact) => {
      if (!normalizedSearch) {
        return true;
      }

      return (
        contact.name.toLowerCase().includes(normalizedSearch) ||
        contact.email.toLowerCase().includes(normalizedSearch) ||
        (contact.phone || "").toLowerCase().includes(normalizedSearch)
      );
    });
  }, [contactSearch, formattedContacts]);

  const filteredApplications = useMemo(() => {
    const normalizedSearch = applicationSearch.trim().toLowerCase();

    return formattedApplications.filter((application) => {
      const matchesFilter =
        applicationFilter === "all" || application.review_status === applicationFilter;
      const matchesSearch =
        !normalizedSearch ||
        application.full_name.toLowerCase().includes(normalizedSearch);

      return matchesFilter && matchesSearch;
    });
  }, [applicationFilter, applicationSearch, formattedApplications]);

  const loadJobs = async () => {
    setLoading((prev) => ({ ...prev, jobs: true }));
    try {
      const data = await adminApi.jobs(token);
      setJobs(data);
    } catch (err) {
      setError(err.message || "Failed to load job postings.");
    } finally {
      setLoading((prev) => ({ ...prev, jobs: false }));
    }
  };

  const loadEvents = async () => {
    setLoading((prev) => ({ ...prev, events: true }));
    try {
      const data = await adminApi.events(token);
      setEvents(data);
    } catch (err) {
      setError(err.message || "Failed to load events.");
    } finally {
      setLoading((prev) => ({ ...prev, events: false }));
    }
  };

  const loadProducts = async () => {
    setLoading((prev) => ({ ...prev, products: true }));
    try {
      const data = await adminApi.products(token);
      setProducts(data);
    } catch (err) {
      setError(err.message || "Failed to load products.");
    } finally {
      setLoading((prev) => ({ ...prev, products: false }));
    }
  };

  const loadContacts = async () => {
    setLoading((prev) => ({ ...prev, contacts: true }));
    try {
      const data = await adminApi.contacts(token);
      setContacts(data);
    } catch (err) {
      setError(err.message || "Failed to load contact submissions.");
    } finally {
      setLoading((prev) => ({ ...prev, contacts: false }));
    }
  };

  const loadApplications = async () => {
    setLoading((prev) => ({ ...prev, applications: true }));
    try {
      const data = await adminApi.applications(token);
      setApplications(data);
      onApplicationsSync?.(data);
      setReviewSelections(
        data.reduce((acc, item) => {
          acc[item.id] = item.review_status;
          return acc;
        }, {})
      );
    } catch (err) {
      setError(err.message || "Failed to load job applications.");
    } finally {
      setLoading((prev) => ({ ...prev, applications: false }));
    }
  };

  useEffect(() => {
    if (token) {
      loadContacts();
      loadEvents();
      loadProducts();
      loadJobs();
      loadApplications();
    }
  }, [token]);

  const submitEvent = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");
    setLoading((prev) => ({ ...prev, event: true }));

    try {
      if (editingEventId) {
        await adminApi.updateEvent(token, editingEventId, eventForm);
      } else {
        await adminApi.createEvent(token, eventForm);
      }
      setEventForm(initialEventForm);
      setEditingEventId("");
      setMessage(editingEventId ? "Event updated successfully." : "Event created successfully.");
      await loadEvents();
    } catch (err) {
      setError(
        err.message || (editingEventId ? "Failed to update event." : "Failed to create event.")
      );
    } finally {
      setLoading((prev) => ({ ...prev, event: false }));
    }
  };

  const submitJob = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");
    setLoading((prev) => ({ ...prev, job: true }));

    try {
      await adminApi.createJob(token, jobForm);
      setJobForm(initialJobForm);
      setMessage("Job posting created successfully.");
      await loadJobs();
      setActiveView("job-postings");
    } catch (err) {
      setError(err.message || "Failed to create job posting.");
    } finally {
      setLoading((prev) => ({ ...prev, job: false }));
    }
  };

  const submitProduct = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");
    setLoading((prev) => ({ ...prev, product: true }));

    try {
      if (editingProductId) {
        await adminApi.updateProduct(token, editingProductId, productForm);
      } else {
        await adminApi.createProduct(token, productForm);
      }
      setProductForm(initialProductForm);
      setEditingProductId("");
      setMessage(
        editingProductId ? "Product updated successfully." : "Product created successfully."
      );
      await loadProducts();
    } catch (err) {
      setError(
        err.message || (editingProductId ? "Failed to update product." : "Failed to create product.")
      );
    } finally {
      setLoading((prev) => ({ ...prev, product: false }));
    }
  };

  const startEditingProduct = (product) => {
    setMessage("");
    setError("");
    setEditingProductId(product.id);
    setProductForm({
      name: product.name,
      description: product.description,
      range: product.range_text,
      topSpeed: product.top_speed,
      badge: product.badge || "New"
    });
  };

  const startEditingEvent = (event) => {
    setMessage("");
    setError("");
    setEditingEventId(event.id);
    setEventForm({
      title: event.title,
      description: event.description,
      venue: event.venue,
      city: event.city,
      eventDate: event.event_date?.split("T")[0] || event.event_date,
      bannerUrl: event.banner_url || "",
      status: event.status
    });
    setActiveView("events");
  };

  const resetEventEditor = () => {
    setEditingEventId("");
    setEventForm(initialEventForm);
    setMessage("");
    setError("");
  };

  const resetProductEditor = () => {
    setEditingProductId("");
    setProductForm(initialProductForm);
    setMessage("");
    setError("");
  };

  const handleDeleteJob = async (jobId) => {
    const confirmed = window.confirm("Do you want to delete this job posting?");
    if (!confirmed) {
      return;
    }

    setMessage("");
    setError("");
    setLoading((prev) => ({ ...prev, deleteJobId: jobId }));

    try {
      const result = await adminApi.deleteJob(token, jobId);
      setJobs((prev) => prev.filter((job) => job.id !== jobId));
      setMessage(result.message || "Job posting deleted successfully.");
    } catch (err) {
      setError(err.message || "Failed to delete job posting.");
    } finally {
      setLoading((prev) => ({ ...prev, deleteJobId: "" }));
    }
  };

  const handleDeleteProduct = async (productId) => {
    const confirmed = window.confirm("Do you want to remove this product from the Product Line?");
    if (!confirmed) {
      return;
    }

    setMessage("");
    setError("");
    setLoading((prev) => ({ ...prev, deleteProductId: productId }));

    try {
      const result = await adminApi.deleteProduct(token, productId);
      setProducts((prev) => prev.filter((product) => product.id !== productId));
      if (editingProductId === productId) {
        resetProductEditor();
      }
      setMessage(result.message || "Product removed successfully.");
    } catch (err) {
      setError(err.message || "Failed to remove product.");
    } finally {
      setLoading((prev) => ({ ...prev, deleteProductId: "" }));
    }
  };

  const handleDeleteEvent = async (eventId) => {
    const confirmed = window.confirm("Do you want to delete this event?");
    if (!confirmed) {
      return;
    }

    setMessage("");
    setError("");
    setLoading((prev) => ({ ...prev, deleteEventId: eventId }));

    try {
      const result = await adminApi.deleteEvent(token, eventId);
      setEvents((prev) => prev.filter((event) => event.id !== eventId));
      if (editingEventId === eventId) {
        resetEventEditor();
      }
      setMessage(result.message || "Event deleted successfully.");
    } catch (err) {
      setError(err.message || "Failed to delete event.");
    } finally {
      setLoading((prev) => ({ ...prev, deleteEventId: "" }));
    }
  };

  const handleReviewUpdate = async (applicationId) => {
    setMessage("");
    setError("");
    setLoading((prev) => ({ ...prev, reviewApplicationId: applicationId }));

    try {
      const reviewStatus = reviewSelections[applicationId];
      const result = await adminApi.reviewApplication(token, applicationId, { reviewStatus });
      setApplications((prev) => {
        const nextApplications = prev.map((application) =>
          application.id === applicationId
            ? { ...application, review_status: reviewStatus }
            : application
        );
        onApplicationsSync?.(nextApplications);
        return nextApplications;
      });
      setMessage(result.message || "Application review updated successfully.");
    } catch (err) {
      setError(err.message || "Failed to update application review.");
    } finally {
      setLoading((prev) => ({ ...prev, reviewApplicationId: "" }));
    }
  };

  const handleDeleteApplication = async (applicationId) => {
    const confirmed = window.confirm("Do you want to delete this reviewed candidate application?");
    if (!confirmed) {
      return;
    }

    setMessage("");
    setError("");
    setLoading((prev) => ({ ...prev, deleteApplicationId: applicationId }));

    try {
      const result = await adminApi.deleteApplication(token, applicationId);
      setApplications((prev) => {
        const nextApplications = prev.filter((application) => application.id !== applicationId);
        onApplicationsSync?.(nextApplications);
        return nextApplications;
      });
      setReviewSelections((prev) => {
        const nextSelections = { ...prev };
        delete nextSelections[applicationId];
        return nextSelections;
      });
      setMessage(result.message || "Application deleted successfully.");
    } catch (err) {
      setError(err.message || "Failed to delete application.");
    } finally {
      setLoading((prev) => ({ ...prev, deleteApplicationId: "" }));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        {[
          ["products", "Product Line"],
          ["contacts", "Contacts"],
          ["events", "Manage Events"],
          ["create-job", "Create Job"],
          ["job-postings", "Job Postings"],
          ["applications", "Applications"]
        ].map(([value, label]) => (
          <button
            key={value}
            type="button"
            className={activeView === value ? "btn-primary" : "btn-secondary"}
            onClick={() => setActiveView(value)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {activeView === "products" ? (
          <section className="card-surface p-6 lg:col-span-2">
            <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
              <form onSubmit={submitProduct}>
                <h2 className="text-xl font-semibold">
                  {editingProductId ? "Update Product" : "Manage Product Line"}
                </h2>
                <p className="mt-2 text-sm text-black/60">
                  {editingProductId
                    ? "Update the selected product and the homepage Product Line will refresh with the new details."
                    : "Add products here and they will appear under the homepage Product Line section."}
                </p>
                <div className="mt-4 grid gap-3">
                  <input
                    className="field"
                    placeholder="Product name"
                    required
                    minLength={2}
                    value={productForm.name}
                    onChange={(event) =>
                      setProductForm((prev) => ({ ...prev, name: event.target.value }))
                    }
                  />
                  <textarea
                    className="field min-h-28"
                    placeholder="Product description"
                    required
                    minLength={10}
                    value={productForm.description}
                    onChange={(event) =>
                      setProductForm((prev) => ({ ...prev, description: event.target.value }))
                    }
                  />
                  <div className="grid gap-3 md:grid-cols-2">
                    <input
                      className="field"
                      placeholder="Range"
                      required
                      minLength={2}
                      value={productForm.range}
                      onChange={(event) =>
                        setProductForm((prev) => ({ ...prev, range: event.target.value }))
                      }
                    />
                    <input
                      className="field"
                      placeholder="Top speed"
                      required
                      minLength={2}
                      value={productForm.topSpeed}
                      onChange={(event) =>
                        setProductForm((prev) => ({ ...prev, topSpeed: event.target.value }))
                      }
                    />
                  </div>
                  <input
                    className="field"
                    placeholder="Badge"
                    value={productForm.badge}
                    onChange={(event) =>
                      setProductForm((prev) => ({ ...prev, badge: event.target.value }))
                    }
                  />
                  <button className="btn-primary" type="submit" disabled={loading.product}>
                    {loading.product
                      ? editingProductId
                        ? "Updating Product..."
                        : "Saving Product..."
                      : editingProductId
                        ? "Update Product"
                        : "Add Product"}
                  </button>
                  {editingProductId ? (
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={resetProductEditor}
                    >
                      Cancel Editing
                    </button>
                  ) : null}
                </div>
              </form>
              <div className="flex min-h-[320px] flex-col rounded-3xl border border-black/10 bg-mist p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold">Active Products</h3>
                    <p className="mt-1 text-sm text-black/55">
                      Edit or remove any product here and the website Product Line will reflect it.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={loadProducts}
                    disabled={loading.products}
                  >
                    {loading.products ? "Refreshing..." : "Refresh"}
                  </button>
                </div>
                <div className="mt-5 min-h-0 flex-1 space-y-4 overflow-y-auto pr-2">
                  {formattedProducts.length ? (
                    formattedProducts.map((product) => (
                      <div key={product.id} className="rounded-2xl border border-black/10 bg-white p-5">
                        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                          <div className="space-y-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="text-lg font-semibold">{product.name}</h4>
                              <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
                                {product.badge || "New"}
                              </span>
                            </div>
                            <p className="text-sm text-black/65">{product.description}</p>
                            <p className="text-sm text-black/55">
                              Range: {product.range_text} | Top Speed: {product.top_speed}
                            </p>
                            <p className="text-xs uppercase tracking-[0.18em] text-black/45">
                              Added on {product.addedAt}
                            </p>
                          </div>
                          <div className="flex flex-wrap gap-3">
                            <button
                              type="button"
                              className="btn-secondary"
                              onClick={() => startEditingProduct(product)}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
                              disabled={loading.deleteProductId === product.id}
                              onClick={() => handleDeleteProduct(product.id)}
                            >
                              {loading.deleteProductId === product.id ? "Removing..." : "Remove"}
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-black/60">No active products found.</p>
                  )}
                </div>
              </div>
            </div>
          </section>
        ) : null}

        {activeView === "contacts" ? (
          <section className="card-surface flex max-h-[75vh] min-h-[420px] flex-col overflow-hidden p-6 lg:col-span-2">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h2 className="text-xl font-semibold">Contact Submissions</h2>
                <p className="mt-2 text-sm text-black/60">
                  Access everyone who contacted ELintz, including message, email, phone, and submission time.
                </p>
              </div>
              <div className="flex flex-col gap-3 md:flex-row md:items-center">
                <input
                  type="search"
                  className="field min-w-[240px]"
                  placeholder="Search by name, email, or phone"
                  value={contactSearch}
                  onChange={(event) => setContactSearch(event.target.value)}
                />
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={loadContacts}
                  disabled={loading.contacts}
                >
                  {loading.contacts ? "Refreshing..." : "Refresh"}
                </button>
              </div>
            </div>
            <div className="mt-6 min-h-0 flex-1 space-y-4 overflow-y-auto pr-2">
              {filteredContacts.length ? (
                filteredContacts.map((contact) => (
                  <div key={contact.id} className="rounded-2xl border border-black/10 bg-mist p-5">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div className="space-y-2">
                        <h3 className="text-lg font-semibold">{contact.name}</h3>
                        <p className="text-sm text-black/55">
                          <a href={`mailto:${contact.email}`} className="hover:text-brand-700">
                            {contact.email}
                          </a>
                          {contact.phone ? (
                            <>
                              {" | "}
                              <a href={`tel:${contact.phone}`} className="hover:text-brand-700">
                                {contact.phone}
                              </a>
                            </>
                          ) : null}
                        </p>
                        <p className="text-sm text-black/65">{contact.message}</p>
                        <p className="text-xs uppercase tracking-[0.18em] text-black/45">
                          Received on {contact.submittedAt}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        <a href={`mailto:${contact.email}`} className="btn-secondary">
                          Email
                        </a>
                        {contact.phone ? (
                          <a href={`tel:${contact.phone}`} className="btn-secondary">
                            Call
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-black/60">
                  {formattedContacts.length
                    ? "No contacts match the current search."
                    : "No contact submissions found yet."}
                </p>
              )}
            </div>
          </section>
        ) : null}

        {activeView === "events" ? (
          <section className="card-surface p-6 lg:col-span-2">
            <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
              <form onSubmit={submitEvent}>
                <h2 className="text-xl font-semibold">
                  {editingEventId ? "Update Event" : "Manage Events"}
                </h2>
                <p className="mt-2 text-sm text-black/60">
                  {editingEventId
                    ? "Update the selected event and the public events page will reflect the new details."
                    : "Create events here and manage the published list from the same panel."}
                </p>
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  <input className="field md:col-span-2" placeholder="Title" required minLength={3} value={eventForm.title} onChange={(e) => setEventForm((p) => ({ ...p, title: e.target.value }))} />
                  <textarea className="field min-h-28 md:col-span-2" placeholder="Description" required minLength={10} value={eventForm.description} onChange={(e) => setEventForm((p) => ({ ...p, description: e.target.value }))} />
                  <input className="field" placeholder="Venue" required minLength={3} value={eventForm.venue} onChange={(e) => setEventForm((p) => ({ ...p, venue: e.target.value }))} />
                  <input className="field" placeholder="City" required minLength={2} value={eventForm.city} onChange={(e) => setEventForm((p) => ({ ...p, city: e.target.value }))} />
                  <input className="field" type="date" required value={eventForm.eventDate} onChange={(e) => setEventForm((p) => ({ ...p, eventDate: e.target.value }))} />
                  <input className="field" type="url" placeholder="Banner URL (optional)" value={eventForm.bannerUrl} onChange={(e) => setEventForm((p) => ({ ...p, bannerUrl: e.target.value }))} />
                  <select className="field md:col-span-2" value={eventForm.status} onChange={(e) => setEventForm((p) => ({ ...p, status: e.target.value }))}>
                    <option value="upcoming">Upcoming</option>
                    <option value="past">Past</option>
                  </select>
                  <button className="btn-primary md:col-span-2" type="submit" disabled={loading.event}>
                    {loading.event
                      ? editingEventId
                        ? "Updating Event..."
                        : "Creating Event..."
                      : editingEventId
                        ? "Update Event"
                        : "Create Event"}
                  </button>
                  {editingEventId ? (
                    <button
                      type="button"
                      className="btn-secondary md:col-span-2"
                      onClick={resetEventEditor}
                    >
                      Cancel Editing
                    </button>
                  ) : null}
                </div>
              </form>
              <div className="flex min-h-[320px] flex-col rounded-3xl border border-black/10 bg-mist p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold">Published Events</h3>
                    <p className="mt-1 text-sm text-black/55">
                      Edit or delete any event here and the public events page will update from this list.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={loadEvents}
                    disabled={loading.events}
                  >
                    {loading.events ? "Refreshing..." : "Refresh"}
                  </button>
                </div>
                <div className="mt-5 min-h-0 flex-1 space-y-4 overflow-y-auto pr-2">
                  {formattedEvents.length ? (
                    formattedEvents.map((event) => (
                      <div key={event.id} className="rounded-2xl border border-black/10 bg-white p-5">
                        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                          <div className="space-y-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="text-lg font-semibold">{event.title}</h4>
                              <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
                                {event.status}
                              </span>
                            </div>
                            <p className="text-sm text-black/65">{event.description}</p>
                            <p className="text-sm text-black/55">
                              {event.venue}, {event.city}
                            </p>
                            <p className="text-sm font-semibold text-black/75">
                              Scheduled for {event.eventDateLabel}
                            </p>
                            <p className="text-xs uppercase tracking-[0.18em] text-black/45">
                              Last updated on {event.updatedAt}
                            </p>
                          </div>
                          <div className="flex flex-wrap gap-3">
                            <button
                              type="button"
                              className="btn-secondary"
                              onClick={() => startEditingEvent(event)}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
                              disabled={loading.deleteEventId === event.id}
                              onClick={() => handleDeleteEvent(event.id)}
                            >
                              {loading.deleteEventId === event.id ? "Deleting..." : "Delete"}
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-black/60">No events found yet.</p>
                  )}
                </div>
              </div>
            </div>
          </section>
        ) : null}

        {activeView === "create-job" ? (
          <form className="card-surface p-6 lg:col-span-2" onSubmit={submitJob}>
            <h2 className="text-xl font-semibold">Create Job Posting</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <input className="field md:col-span-2" placeholder="Title" required minLength={3} value={jobForm.title} onChange={(e) => setJobForm((p) => ({ ...p, title: e.target.value }))} />
              <input className="field" placeholder="Department" required minLength={2} value={jobForm.department} onChange={(e) => setJobForm((p) => ({ ...p, department: e.target.value }))} />
              <input className="field" placeholder="Location" required minLength={2} value={jobForm.location} onChange={(e) => setJobForm((p) => ({ ...p, location: e.target.value }))} />
              <input className="field md:col-span-2" placeholder="Employment type" required minLength={2} value={jobForm.employmentType} onChange={(e) => setJobForm((p) => ({ ...p, employmentType: e.target.value }))} />
              <textarea className="field min-h-28 md:col-span-2" placeholder="Description" required minLength={10} value={jobForm.description} onChange={(e) => setJobForm((p) => ({ ...p, description: e.target.value }))} />
              <label className="flex items-center gap-3 text-sm text-black/70 md:col-span-2">
                <input
                  type="checkbox"
                  checked={jobForm.isActive}
                  onChange={(e) => setJobForm((p) => ({ ...p, isActive: e.target.checked }))}
                />
                Active posting
              </label>
              <button className="btn-primary md:col-span-2" type="submit" disabled={loading.job}>
                {loading.job ? "Creating Job..." : "Create Job"}
              </button>
            </div>
          </form>
        ) : null}

        {activeView === "job-postings" ? (
          <section className="card-surface p-6 lg:col-span-2">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold">Job Postings</h2>
                <p className="mt-2 text-sm text-black/60">Active job postings can be deleted from here.</p>
              </div>
              <button
                type="button"
                className="btn-secondary"
                onClick={loadJobs}
                disabled={loading.jobs}
              >
                {loading.jobs ? "Refreshing..." : "Refresh"}
              </button>
            </div>
            <div className="mt-6 space-y-4">
              {formattedJobs.length ? (
                formattedJobs.map((job) => (
                  <div key={job.id} className="rounded-2xl border border-black/10 bg-mist p-5">
                    <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                      <div className="space-y-2">
                        <h3 className="text-lg font-semibold">{job.title}</h3>
                        <p className="text-sm text-black/55">
                          {job.department} | {job.location} | {job.employment_type}
                        </p>
                        <p className="text-sm text-black/65">{job.description}</p>
                        <p className="text-xs uppercase tracking-[0.18em] text-black/45">
                          Posted on {job.postedAt}
                        </p>
                      </div>
                      <button
                        type="button"
                        className="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
                        disabled={loading.deleteJobId === job.id}
                        onClick={() => handleDeleteJob(job.id)}
                      >
                        {loading.deleteJobId === job.id ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-black/60">No active job postings found.</p>
              )}
            </div>
          </section>
        ) : null}

        {activeView === "applications" ? (
          <section className="card-surface flex max-h-[75vh] min-h-[420px] flex-col overflow-hidden p-6 lg:col-span-2">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h2 className="text-xl font-semibold">Job Applications</h2>
                <p className="mt-2 text-sm text-black/60">
                  Review candidates by role, open resumes, and update their status.
                </p>
              </div>
              <div className="flex flex-col gap-3 md:flex-row md:items-center">
                <input
                  type="search"
                  className="field min-w-[220px]"
                  placeholder="Search by candidate name"
                  value={applicationSearch}
                  onChange={(event) => setApplicationSearch(event.target.value)}
                />
                <select
                  className="field min-w-[180px]"
                  value={applicationFilter}
                  onChange={(event) => setApplicationFilter(event.target.value)}
                >
                  <option value="all">All reviews</option>
                  <option value="pending">Pending</option>
                  <option value="reviewed">Reviewed</option>
                  <option value="shortlisted">Shortlisted</option>
                  <option value="rejected">Rejected</option>
                </select>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={loadApplications}
                  disabled={loading.applications}
                >
                  {loading.applications ? "Refreshing..." : "Refresh"}
                </button>
              </div>
            </div>
            <div className="mt-6 min-h-0 flex-1 space-y-4 overflow-y-auto pr-2">
              {filteredApplications.length ? (
                filteredApplications.map((application) => (
                  <div key={application.id} className="rounded-2xl border border-black/10 bg-mist p-5">
                    <div className="grid gap-4 lg:grid-cols-[1.4fr_0.8fr]">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-semibold">{application.full_name}</h3>
                          <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
                            {application.review_status}
                          </span>
                        </div>
                        <p className="text-sm text-black/55">
                          Applied for {application.job_title}
                          {application.department ? ` | ${application.department}` : ""}
                          {application.location ? ` | ${application.location}` : ""}
                          {application.employment_type ? ` | ${application.employment_type}` : ""}
                        </p>
                        <p className="text-sm text-black/65">
                          {application.email} | {application.phone} | {application.experience_years} years experience
                        </p>
                        <p className="text-xs uppercase tracking-[0.18em] text-black/45">
                          Applied on {application.appliedAt}
                        </p>
                        {application.linkedin_url ? (
                          <a
                            href={application.linkedin_url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-block text-sm font-medium text-brand-700 underline-offset-4 hover:underline"
                          >
                            Open LinkedIn profile
                          </a>
                        ) : null}
                      </div>
                      <div className="space-y-3">
                        <a
                          href={buildAssetUrl(application.resume_path)}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-secondary inline-flex w-full justify-center"
                        >
                          Open Resume
                        </a>
                        <select
                          className="field"
                          value={reviewSelections[application.id] || application.review_status}
                          onChange={(event) =>
                            setReviewSelections((prev) => ({
                              ...prev,
                              [application.id]: event.target.value
                            }))
                          }
                        >
                          <option value="pending">Pending</option>
                          <option value="reviewed">Reviewed</option>
                          <option value="shortlisted">Shortlisted</option>
                          <option value="rejected">Rejected</option>
                        </select>
                        <button
                          type="button"
                          className="btn-primary w-full"
                          disabled={loading.reviewApplicationId === application.id}
                          onClick={() => handleReviewUpdate(application.id)}
                        >
                          {loading.reviewApplicationId === application.id ? "Updating..." : "Update Review"}
                        </button>
                        <button
                          type="button"
                          className="w-full rounded-full bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-red-300"
                          disabled={
                            loading.deleteApplicationId === application.id ||
                            application.review_status === "pending"
                          }
                          onClick={() => handleDeleteApplication(application.id)}
                        >
                          {loading.deleteApplicationId === application.id ? "Deleting..." : "Delete Candidate"}
                        </button>
                        {application.review_status === "pending" ? (
                          <p className="text-xs text-black/50">
                            Update the review status first, then delete the candidate if needed.
                          </p>
                        ) : null}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-black/60">
                  {formattedApplications.length
                    ? "No candidates match the current search or review filter."
                    : "No job applications found yet."}
                </p>
              )}
            </div>
          </section>
        ) : null}
      </div>
      {error ? <p className="text-sm text-red-600 lg:col-span-2">{error}</p> : null}
      {message ? <p className="text-sm text-brand-700">{message}</p> : null}
    </div>
  );
}
