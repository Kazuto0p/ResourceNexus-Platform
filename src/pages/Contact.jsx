import ContactForm from '../components/contact/ContactForm';

export default function Contact() {
  return (
    <div className="w-full">
      <div className="pt-24 pb-8 text-center px-6">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">Partner With Us</h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
          Scale the synthesis paradigm in your municipality or corporate campus.
        </p>
      </div>
      <ContactForm />
    </div>
  );
}
