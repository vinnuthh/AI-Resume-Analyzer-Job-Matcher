
import { useState } from "react";
import {
  BrainCircuit,
  UploadCloud,
  FileText,
  BriefcaseBusiness,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  X,
  Loader2,
  Target,
  Zap,
  ShieldCheck,
  TrendingUp,
  RefreshCw,
  MoveUpRight,
  Lightbulb,
  GraduationCap,
} from "lucide-react";

import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

function App() {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSelectedFile = (selectedFile) => {
    if (!selectedFile) return;

    const validFile =
      selectedFile.name.toLowerCase().endsWith(".pdf") ||
      selectedFile.name.toLowerCase().endsWith(".docx");

    if (!validFile) {
      setError("Please upload a PDF or DOCX resume.");
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("Your resume must be smaller than 5 MB.");
      return;
    }

    setFile(selectedFile);
    setError("");
    setResult(null);
  };

  const handleFileChange = (event) => {
    handleSelectedFile(event.target.files?.[0]);
    event.target.value = "";
  };

  const analyzeResume = async () => {
    if (!file) {
      setError("Please upload your resume first.");
      return;
    }

    if (!jobDescription.trim()) {
      setError("Please enter the job description.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const uploadResponse = await fetch(
        `${API_URL}/resume/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      const uploadData = await uploadResponse.json();

      if (!uploadResponse.ok) {
        throw new Error(
          uploadData.detail || "Resume upload failed."
        );
      }

      const matchResponse = await fetch(
        `${API_URL}/job/match`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            resume_text: uploadData.extracted_text,
            job_description: jobDescription,
          }),
        }
      );

      const matchData = await matchResponse.json();

      if (!matchResponse.ok) {
        throw new Error(
          matchData.detail || "Job matching failed."
        );
      }

      setResult(matchData);

      setTimeout(() => {
        document
          .getElementById("results")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } catch (err) {
      setError(
        err instanceof TypeError
          ? "Unable to connect to ResumeIQ. Please try again later."
          : err.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const resetAnalysis = () => {
    setFile(null);
    setJobDescription("");
    setResult(null);
    setError("");
  };

  const feedback = result?.feedback || {};
  const analysis = result?.match_analysis;

  const matchPercentage = Math.min(
    100,
    Math.max(0, Number(analysis?.match_percentage || 0))
  );

  const matchedSkills = analysis?.matched_skills || [];
  const missingSkills = analysis?.missing_skills || [];

  const feedbackSections = [
    {
      title: "Your strengths",
      items: feedback.strengths,
      icon: CheckCircle2,
      color: "text-emerald-700",
      background: "bg-[#e6f2e9]",
    },
    {
      title: "Improvement suggestions",
      items: feedback.improvement_suggestions,
      icon: Zap,
      color: "text-[#577aa0]",
      background: "bg-[#e8f0f8]",
    },
    {
      title: "Missing skills guidance",
      items: feedback.missing_skills_guidance,
      icon: Target,
      color: "text-amber-700",
      background: "bg-[#f8f0df]",
    },
    {
      title: "Recommended projects",
      items: feedback.project_improvements,
      icon: Lightbulb,
      color: "text-violet-700",
      background: "bg-[#eee9f8]",
    },
    {
      title: "Additional suggestions",
      items: feedback.suggestions,
      icon: Sparkles,
      color: "text-violet-700",
      background: "bg-[#eee9f8]",
    },
  ];

  return (
    <div className="min-h-screen overflow-hidden bg-[#f7f9fb] text-[#202b38]">

      {/* NAVIGATION */}

      <nav className="relative z-20 border-b border-[#e9edf1] bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 lg:px-12">

          <a href="#" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#dce9f5] text-[#527ba3]">
              <BrainCircuit size={25} />
            </div>

            <div>
              <h1 className="text-[23px] font-extrabold tracking-tight text-[#202b38]">
                Resume<span className="text-[#789dc3]">IQ</span>
              </h1>
              <p className="text-[9px] font-semibold tracking-[2px] text-[#8a98a7]">
                CAREER INTELLIGENCE
              </p>
            </div>
          </a>

          <div className="hidden items-center gap-9 text-sm font-medium text-[#657383] md:flex">
            <a href="#how-it-works" className="transition hover:text-[#527ba3]">
              How it works
            </a>
            <a href="#analyzer" className="transition hover:text-[#527ba3]">
              Resume analyzer
            </a>
            <a href="#about" className="transition hover:text-[#527ba3]">
              About
            </a>
          </div>

          <a
            href="#analyzer"
            className="flex items-center gap-2 rounded-full bg-[#263849] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#527ba3]"
          >
            Get started
            <ArrowRight size={15} />
          </a>
        </div>
      </nav>

      {/* HERO */}

      <main>

        <section className="relative mx-auto max-w-[1400px] px-6 pb-16 pt-16 lg:px-12 lg:pb-24 lg:pt-24">

          <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-[#dce9f5]/60 blur-[110px]" />
          <div className="pointer-events-none absolute -left-40 top-60 h-[350px] w-[350px] rounded-full bg-[#e8e2f5]/60 blur-[100px]" />

          <div className="relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">

            {/* Hero content */}

            <div>

              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#dce5ed] bg-white px-4 py-2 shadow-sm">
                <Sparkles size={15} className="text-[#7198bd]" />
                <span className="text-[11px] font-bold tracking-[1.5px] text-[#71869a]">
                  YOUR CAREER, REIMAGINED
                </span>
              </div>

              <h2 className="max-w-2xl text-[48px] font-extrabold leading-[1.08] tracking-[-2.5px] text-[#202b38] sm:text-[64px] lg:text-[76px]">
                Your next
                <br />
                opportunity
                <br />
                <span className="text-[#82a8cc]">
                  starts here.
                </span>
              </h2>

              <p className="mt-8 max-w-lg text-[15px] leading-8 text-[#758291] sm:text-base">
                Your resume tells your story. Let AI help you make it
                stronger. Discover your skills, uncover opportunities,
                and understand how well you match your dream job.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="#analyzer"
                  className="group flex items-center gap-3 rounded-full bg-[#263849] px-7 py-4 text-sm font-semibold text-white shadow-xl shadow-[#263849]/10 transition hover:-translate-y-1 hover:bg-[#527ba3]"
                >
                  Analyze my resume
                  <ArrowRight
                    size={17}
                    className="transition group-hover:translate-x-1"
                  />
                </a>

                <a
                  href="#how-it-works"
                  className="flex items-center gap-2 rounded-full border border-[#dce4eb] bg-white px-7 py-4 text-sm font-semibold text-[#536577] transition hover:bg-[#edf3f8]"
                >
                  Explore features
                  <MoveUpRight size={16} />
                </a>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-7 gap-y-4 text-xs font-medium text-[#82909e]">
                <span className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-[#7fa88d]" />
                  Secure processing
                </span>

                <span className="flex items-center gap-2">
                  <BrainCircuit size={16} className="text-[#829dc0]" />
                  Groq AI insights
                </span>

                <span className="flex items-center gap-2">
                  <Target size={16} className="text-[#b19bcf]" />
                  Skill-based matching
                </span>
              </div>

            </div>

            {/* Hero visual */}

            <div className="relative mx-auto w-full max-w-[540px]">

              <div className="absolute -right-5 -top-8 h-32 w-32 rounded-full bg-[#e8e1f4] blur-2xl" />
              <div className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-[#dcebdc] blur-2xl" />

              <div className="relative rotate-1 rounded-[32px] border border-white bg-white p-4 shadow-[0_30px_90px_rgba(58,79,103,0.13)] sm:p-6">

                <div className="flex items-center justify-between border-b border-[#edf0f3] pb-5">
                  <div>
                    <p className="text-[10px] font-bold tracking-[2px] text-[#94a0ac]">
                      YOUR CAREER SNAPSHOT
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-[#273647]">
                      Resume overview
                    </h3>
                  </div>

                  <div className="rounded-xl bg-[#edf4fa] p-3 text-[#6f94b8]">
                    <FileText size={23} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 py-7">

                  <div className="rounded-2xl bg-[#edf3f8] p-5">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#778b9e]">
                        Job compatibility
                      </span>
                      <Target size={17} className="text-[#6c91b5]" />
                    </div>

                    <div className="text-[42px] font-extrabold tracking-tight text-[#334c65]">
                      87<span className="text-2xl">%</span>
                    </div>

                    <p className="mt-2 text-[10px] text-[#8192a1]">
                      Illustrative score
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#edf4ed] p-5">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#7c927e]">
                        Skills detected
                      </span>
                      <CheckCircle2 size={17} className="text-[#78a183]" />
                    </div>

                    <div className="text-[42px] font-extrabold tracking-tight text-[#476c50]">
                      24
                    </div>

                    <p className="mt-2 text-[10px] text-[#819a85]">
                      Example skill count
                    </p>
                  </div>

                </div>

                <div className="rounded-2xl border border-[#edf0f3] p-5">

                  <div className="mb-5 flex items-center justify-between">
                    <h4 className="text-sm font-bold text-[#344455]">
                      Career strengths
                    </h4>
                    <span className="rounded-full bg-[#f0ecf8] px-3 py-1 text-[10px] font-semibold text-[#917db1]">
                      AI INSIGHTS
                    </span>
                  </div>

                  <div className="space-y-4">
                    {[
                      ["Python", "bg-[#8aadd0]", "85%"],
                      ["Machine Learning", "bg-[#a8c5aa]", "72%"],
                      ["SQL", "bg-[#b7a5d4]", "65%"],
                    ].map(([name, color, width]) => (
                      <div key={name}>
                        <div className="mb-2 flex justify-between text-xs">
                          <span className="font-medium text-[#647383]">
                            {name}
                          </span>
                          <span className="text-[#9aa5af]">{width}</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-[#f0f2f4]">
                          <div
                            className={`h-full rounded-full ${color}`}
                            style={{ width }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                </div>

                <div className="mt-4 flex items-center gap-3 rounded-2xl bg-[#f7f4ec] p-4">
                  <div className="rounded-xl bg-white p-2 text-[#b49761]">
                    <Sparkles size={19} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#65563d]">
                      Your next step matters.
                    </p>
                    <p className="mt-1 text-[10px] text-[#96866a]">
                      Discover what your target role requires.
                    </p>
                  </div>
                </div>

              </div>

              <div className="absolute -bottom-8 -right-3 hidden rounded-2xl border border-white bg-white px-5 py-4 shadow-xl sm:block">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-[#e7f1e8] p-2 text-[#709777]">
                    <TrendingUp size={19} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#344455]">
                      Grow with insight
                    </p>
                    <p className="text-[10px] text-[#98a3ae]">
                      Make informed career moves
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* FEATURES */}

        <section id="how-it-works" className="border-y border-[#e9edf1] bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-12">

            <div className="mb-12 max-w-xl">
              <p className="text-[11px] font-bold tracking-[2px] text-[#82a1bf]">
                A SMARTER WAY FORWARD
              </p>

              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#263849] sm:text-4xl">
                Everything you need to move forward.
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#82909d]">
                Understand your resume from the perspective of the
                opportunities you want.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">

              <div className="rounded-[26px] bg-[#edf3f8] p-7 transition hover:-translate-y-1">
                <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#7097bc]">
                  <FileText size={23} />
                </div>
                <h3 className="text-lg font-bold text-[#334b63]">
                  Resume analysis
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#718497]">
                  Extract technical skills and understand the strengths
                  already present in your resume.
                </p>
              </div>

              <div className="rounded-[26px] bg-[#edf4ed] p-7 transition hover:-translate-y-1">
                <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#73977a]">
                  <Target size={23} />
                </div>
                <h3 className="text-lg font-bold text-[#405e47]">
                  Job compatibility
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#7d9280]">
                  Compare detected resume skills with job requirements
                  and identify missing skills.
                </p>
              </div>

              <div className="rounded-[26px] bg-[#f0ecf8] p-7 transition hover:-translate-y-1">
                <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#9883bc]">
                  <BrainCircuit size={23} />
                </div>
                <h3 className="text-lg font-bold text-[#574a70]">
                  AI career guidance
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#8c809e]">
                  Receive actionable suggestions, improvement ideas,
                  and project recommendations.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* RESUME ANALYZER */}

        <section id="analyzer" className="mx-auto max-w-[1400px] px-6 py-20 lg:px-12 lg:py-28">

          <div className="mx-auto mb-12 max-w-2xl text-center">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#edf3f8] px-4 py-2 text-[10px] font-bold tracking-[1.5px] text-[#6688aa]">
              <Sparkles size={14} />
              YOUR PERSONAL CAREER WORKSPACE
            </div>

            <h2 className="text-4xl font-extrabold tracking-tight text-[#253545] sm:text-5xl">
              Let's understand
              <span className="block text-[#82a8cc]">
                your potential.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#84909c]">
              Upload your resume and paste a job description.
              We'll help you understand how they align.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">

            {/* UPLOAD CARD */}

            <div className="rounded-[28px] border border-[#e7edf2] bg-white p-6 shadow-[0_15px_55px_rgba(54,76,100,0.05)] sm:p-8">

              <div className="mb-7 flex items-center gap-4">
                <div className="rounded-2xl bg-[#eaf1f8] p-3 text-[#7197bb]">
                  <UploadCloud size={24} />
                </div>

                <div>
                  <h3 className="font-bold text-[#304255]">
                    Upload your resume
                  </h3>
                  <p className="mt-1 text-xs text-[#9aa5af]">
                    Your career story starts here
                  </p>
                </div>
              </div>

              <label
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();
                  handleSelectedFile(event.dataTransfer.files?.[0]);
                }}
                className="group flex min-h-[260px] cursor-pointer flex-col items-center justify-center rounded-[22px] border-2 border-dashed border-[#cbdbea] bg-[#f7fafd] p-7 text-center transition hover:border-[#82a8cc] hover:bg-[#f0f6fb]"
              >

                <input
                  type="file"
                  accept=".pdf,.docx"
                  className="hidden"
                  onChange={handleFileChange}
                />

                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-[22px] bg-white text-[#82a8cc] shadow-sm transition group-hover:-translate-y-1">
                  <UploadCloud size={30} />
                </div>

                <p className="font-bold text-[#34495d]">
                  Drop your resume here
                </p>

                <p className="mt-2 text-sm text-[#96a2ae]">
                  or click to browse your files
                </p>

                <div className="mt-6 flex gap-2">
                  <span className="rounded-lg bg-white px-3 py-2 text-[10px] font-bold text-[#7e91a4] shadow-sm">
                    PDF
                  </span>
                  <span className="rounded-lg bg-white px-3 py-2 text-[10px] font-bold text-[#7e91a4] shadow-sm">
                    DOCX
                  </span>
                  <span className="rounded-lg bg-white px-3 py-2 text-[10px] font-bold text-[#7e91a4] shadow-sm">
                    MAX 5 MB
                  </span>
                </div>
              </label>

              {file && (
                <div className="mt-5 flex items-center justify-between rounded-2xl border border-[#dce9f1] bg-[#f1f7fb] p-4">

                  <div className="flex min-w-0 items-center gap-3">
                    <div className="rounded-xl bg-white p-3 text-[#7197bb]">
                      <FileText size={21} />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#34495d]">
                        {file.name}
                      </p>
                      <p className="mt-1 text-xs text-[#8c9aa7]">
                        {(file.size / 1024).toFixed(1)} KB
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setFile(null);
                      setResult(null);
                    }}
                    className="rounded-xl p-2 text-[#8795a2] transition hover:bg-white hover:text-red-500"
                    aria-label="Remove resume"
                  >
                    <X size={19} />
                  </button>
                </div>
              )}

            </div>

            {/* JOB DESCRIPTION CARD */}

            <div className="rounded-[28px] border border-[#e7edf2] bg-white p-6 shadow-[0_15px_55px_rgba(54,76,100,0.05)] sm:p-8">

              <div className="mb-7 flex items-center gap-4">
                <div className="rounded-2xl bg-[#edf4ed] p-3 text-[#779b7d]">
                  <BriefcaseBusiness size={24} />
                </div>

                <div>
                  <h3 className="font-bold text-[#304255]">
                    Target job description
                  </h3>
                  <p className="mt-1 text-xs text-[#9aa5af]">
                    Tell us which opportunity you're targeting
                  </p>
                </div>
              </div>

              <textarea
                value={jobDescription}
                onChange={(event) =>
                  setJobDescription(event.target.value)
                }
                placeholder={`Paste the complete job description here...

Example:

We are looking for a Junior AI Engineer with Python, Machine Learning, SQL, Docker and TensorFlow skills...

Include responsibilities, qualifications and required skills.`}
                className="min-h-[260px] w-full resize-y rounded-[22px] border border-[#e6edf2] bg-[#f8fafc] p-5 text-sm leading-7 text-[#425366] outline-none transition placeholder:text-[#a7b1ba] focus:border-[#9bb9d5] focus:bg-white focus:ring-4 focus:ring-[#eaf2f9]"
              />

              <div className="mt-4 flex items-center justify-between text-xs text-[#9ba6b0]">
                <span>Job requirements</span>
                <span>{jobDescription.length} characters</span>
              </div>

            </div>

          </div>

          {/* ERROR */}

          {error && (
            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              <AlertCircle size={20} />
              {error}
            </div>
          )}

          {/* ACTION BUTTON */}

          <div className="mt-9 flex flex-wrap justify-center gap-4">

            <button
              onClick={analyzeResume}
              disabled={loading}
              className="group flex items-center justify-center gap-3 rounded-full bg-[#263849] px-9 py-5 text-sm font-bold text-white shadow-xl shadow-[#263849]/15 transition hover:-translate-y-1 hover:bg-[#527ba3] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={19} className="animate-spin" />
                  Analyzing your resume...
                </>
              ) : (
                <>
                  <Sparkles size={19} />
                  Analyze my resume
                  <ArrowRight
                    size={18}
                    className="transition group-hover:translate-x-1"
                  />
                </>
              )}
            </button>

            {result && (
              <button
                onClick={resetAnalysis}
                className="flex items-center gap-2 rounded-full border border-[#dce5ed] bg-white px-7 py-4 text-sm font-semibold text-[#637486] transition hover:bg-[#edf3f8]"
              >
                <RefreshCw size={16} />
                New analysis
              </button>
            )}

          </div>

        </section>

        {/* RESULTS */}

        {result && analysis && (
          <section id="results" className="border-t border-[#e9edf1] bg-white py-20 lg:py-28">

            <div className="mx-auto max-w-[1400px] space-y-12 px-6 lg:px-12">

              <div className="text-center">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#edf4ed] px-4 py-2 text-[10px] font-bold tracking-[1.5px] text-[#63886a]">
                  <CheckCircle2 size={15} />
                  ANALYSIS COMPLETED
                </div>

                <h2 className="text-4xl font-extrabold tracking-tight text-[#263849] sm:text-5xl">
                  Your match report.
                </h2>

                <p className="mt-4 text-sm text-[#8a97a3]">
                  Here's how your resume aligns with the target role.
                </p>
              </div>

              {/* SCORE CARDS */}

              <div className="grid gap-5 lg:grid-cols-3">

                {/* SCORE */}

                <div className="flex flex-col items-center justify-center rounded-[28px] bg-[#edf3f8] p-8 text-center">

                  <p className="text-xs font-bold tracking-[1.5px] text-[#728ca4]">
                    OVERALL COMPATIBILITY
                  </p>

                  <div
                    className="relative mt-7 flex h-48 w-48 items-center justify-center rounded-full"
                    style={{
                      background: `conic-gradient(#779fc4 ${matchPercentage * 3.6}deg, #dce6ef 0deg)`,
                    }}
                  >
                    <div className="flex h-[165px] w-[165px] flex-col items-center justify-center rounded-full bg-[#edf3f8]">
                      <span className="text-[48px] font-extrabold tracking-tight text-[#344f69]">
                        {matchPercentage}%
                      </span>
                      <span className="text-[10px] font-bold tracking-[1.5px] text-[#8295a7]">
                        SKILL OVERLAP
                      </span>
                    </div>
                  </div>

                  <p className="mt-6 max-w-[250px] text-xs leading-6 text-[#8394a3]">
                    Based on detected technical skills in your resume
                    and the job description.
                  </p>

                </div>

                {/* MATCHED */}

                <div className="rounded-[28px] bg-[#edf4ed] p-8">

                  <div className="flex items-center justify-between">
                    <div className="rounded-2xl bg-white p-3 text-[#719879]">
                      <CheckCircle2 size={24} />
                    </div>
                    <span className="rounded-full bg-white px-4 py-2 text-[10px] font-bold tracking-wider text-[#709478]">
                      MATCHED
                    </span>
                  </div>

                  <p className="mt-9 text-6xl font-extrabold tracking-tight text-[#456e4d]">
                    {matchedSkills.length}
                  </p>

                  <h3 className="mt-3 text-lg font-bold text-[#45634a]">
                    Matched skills
                  </h3>

                  <p className="mt-3 max-w-xs text-sm leading-7 text-[#829784]">
                    Required job skills already detected in your resume.
                  </p>

                </div>

                {/* MISSING */}

                <div className="rounded-[28px] bg-[#f8f0e3] p-8">

                  <div className="flex items-center justify-between">
                    <div className="rounded-2xl bg-white p-3 text-[#b48e54]">
                      <TrendingUp size={24} />
                    </div>
                    <span className="rounded-full bg-white px-4 py-2 text-[10px] font-bold tracking-wider text-[#ad8b58]">
                      TO IMPROVE
                    </span>
                  </div>

                  <p className="mt-9 text-6xl font-extrabold tracking-tight text-[#997747]">
                    {missingSkills.length}
                  </p>

                  <h3 className="mt-3 text-lg font-bold text-[#80633e]">
                    Missing skills
                  </h3>

                  <p className="mt-3 max-w-xs text-sm leading-7 text-[#a28d6c]">
                    Job requirements that were not detected in your resume.
                  </p>

                </div>

              </div>

              {/* SKILLS */}

              <div className="grid gap-6 lg:grid-cols-2">

                <div className="rounded-[28px] border border-[#e6eee8] bg-[#f8fbf8] p-7 sm:p-9">

                  <div className="mb-7 flex items-center gap-3">
                    <div className="rounded-xl bg-[#e6f0e8] p-3 text-[#6f9477]">
                      <CheckCircle2 size={21} />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#3c5e44]">
                        Skills you already have
                      </h3>
                      <p className="mt-1 text-xs text-[#91a395]">
                        Detected in your resume
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {matchedSkills.length > 0 ? (
                      matchedSkills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-[#d9e8dc] bg-white px-4 py-2.5 text-xs font-semibold text-[#64836b]"
                        >
                          <CheckCircle2
                            size={13}
                            className="mr-2 inline"
                          />
                          {skill}
                        </span>
                      ))
                    ) : (
                      <p className="text-sm text-[#91a395]">
                        No matching skills found.
                      </p>
                    )}
                  </div>

                </div>

                <div className="rounded-[28px] border border-[#f0e8d9] bg-[#fdfaf5] p-7 sm:p-9">

                  <div className="mb-7 flex items-center gap-3">
                    <div className="rounded-xl bg-[#f7eddd] p-3 text-[#b08a54]">
                      <Target size={21} />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#81643f]">
                        Skills to develop
                      </h3>
                      <p className="mt-1 text-xs text-[#aa997f]">
                        Not detected in your resume
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {missingSkills.length > 0 ? (
                      missingSkills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-[#eee1c9] bg-white px-4 py-2.5 text-xs font-semibold text-[#a08353]"
                        >
                          {skill}
                        </span>
                      ))
                    ) : (
                      <p className="text-sm text-[#aa997f]">
                        No missing skills detected.
                      </p>
                    )}
                  </div>

                </div>

              </div>

              {/* AI FEEDBACK */}

              <div className="overflow-hidden rounded-[30px] border border-[#e7e1f0] bg-[#faf8fd]">

                <div className="flex flex-wrap items-center justify-between gap-5 border-b border-[#ebe5f2] bg-[#f1edf8] p-7 sm:p-9">

                  <div className="flex items-center gap-4">
                    <div className="rounded-2xl bg-white p-4 text-[#9882bc] shadow-sm">
                      <BrainCircuit size={27} />
                    </div>

                    <div>
                      <p className="text-[10px] font-bold tracking-[2px] text-[#9a8bb0]">
                        INTELLIGENT CAREER ANALYSIS
                      </p>
                      <h3 className="mt-1 text-2xl font-extrabold text-[#514467]">
                        Your AI career insights
                      </h3>
                    </div>
                  </div>

                  <span className="rounded-full bg-white px-4 py-2 text-[10px] font-bold tracking-wider text-[#8d7ca8]">
                    {feedback.feedback_source === "groq_ai"
                      ? "POWERED BY GROQ AI"
                      : "RULE-BASED FEEDBACK"}
                  </span>

                </div>

                <div className="space-y-10 p-7 sm:p-9">

                  {feedback.summary && (
                    <div>
                      <h4 className="mb-3 flex items-center gap-2 font-bold text-[#66547e]">
                        <Sparkles size={18} />
                        Overall assessment
                      </h4>
                      <p className="max-w-4xl text-sm leading-8 text-[#7e778b]">
                        {feedback.summary}
                      </p>
                    </div>
                  )}

                  {feedbackSections.map((section) => {
                    const Icon = section.icon;

                    if (!section.items?.length) return null;

                    return (
                      <div key={section.title}>
                        <h4 className={`mb-5 flex items-center gap-3 font-bold ${section.color}`}>
                          <span className={`rounded-xl p-2 ${section.background}`}>
                            <Icon size={18} />
                          </span>
                          {section.title}
                        </h4>

                        <div className="grid gap-3 md:grid-cols-2">
                          {section.items.map((item, index) => (
                            <div
                              key={index}
                              className="flex gap-3 rounded-2xl border border-[#eeeaf3] bg-white p-5"
                            >
                              <span className="mt-0.5 text-[#a89ac0]">
                                <CheckCircle2 size={16} />
                              </span>
                              <p className="text-sm leading-7 text-[#777486]">
                                {item}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}

                </div>

              </div>

              <div className="text-center">
                <button
                  onClick={resetAnalysis}
                  className="inline-flex items-center gap-2 rounded-full border border-[#dce5ed] bg-white px-7 py-4 text-sm font-semibold text-[#637486] transition hover:bg-[#edf3f8]"
                >
                  <RefreshCw size={16} />
                  Start a new analysis
                </button>
              </div>

            </div>
          </section>
        )}

      </main>

      {/* FOOTER */}

      <footer id="about" className="border-t border-[#e9edf1] bg-[#f0f4f7]">

        <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-8 px-6 py-12 md:flex-row md:items-center lg:px-12">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white p-3 text-[#789cbd]">
              <BrainCircuit size={22} />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-[#34485c]">
                Resume<span className="text-[#82a8cc]">IQ</span>
              </h3>
              <p className="text-[10px] tracking-wider text-[#94a1ad]">
                CAREER INTELLIGENCE PLATFORM
              </p>
            </div>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#87939e] md:text-right">
            Helping you understand your skills, discover opportunities,
            and make smarter career decisions.
          </p>

        </div>

        <div className="border-t border-[#e1e8ee] py-5 text-center text-[11px] text-[#9ba6b0]">
          © 2026 ResumeIQ · AI-Powered Resume Analyzer & Job Matcher
        </div>

      </footer>

    </div>
  );
}

export default App;
