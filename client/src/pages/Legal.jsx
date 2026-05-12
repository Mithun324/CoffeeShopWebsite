import { motion } from 'framer-motion';

export default function Legal() {
  return (
    <div className="pt-28 pb-32">
      <div className="container mx-auto px-8 max-w-4xl">
        <header className="mb-24">
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm uppercase tracking-[0.3em] text-primary mb-6 font-semibold"
          >
            Compliance & Ethics
          </motion.h2>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-5xl md:text-7xl font-headline text-on-surface mb-12"
          >
            The Legal <span className="italic">Frame</span>
          </motion.h1>
        </header>

        <div className="space-y-24">
          <section className="space-y-8">
            <h3 className="text-3xl font-headline text-primary border-b border-outline-variant/20 pb-4">Privacy Framework</h3>
            <div className="space-y-6 text-on-surface-variant font-light leading-relaxed text-lg">
              <p>
                At The Artisan Editorial, we respect your morning ritual and your personal data. We only collect information that is strictly necessary to roast and deliver your beans.
              </p>
              <h4 className="text-on-surface font-semibold tracking-widest text-xs uppercase pt-4">Data Collection</h4>
              <p>
                We collect your name, shipping address, and email when you place an order. This information is stored in our secure roastery database and encrypted during transit.
              </p>
              <h4 className="text-on-surface font-semibold tracking-widest text-xs uppercase pt-4">Third Parties</h4>
              <p>
                We share your address with our delivery partners (e.g., DHL, FedEx) and your payment info with our processor (Stripe). We never sell your ritual patterns to advertisers.
              </p>
            </div>
          </section>

          <section className="space-y-8">
            <h3 className="text-3xl font-headline text-primary border-b border-outline-variant/20 pb-4">Terms of Subscription</h3>
            <div className="space-y-6 text-on-surface-variant font-light leading-relaxed text-lg">
              <p>
                By enrolling in an Artisan Subscription, you agree to recurring monthly billing. You may pause, edit, or cancel your subscription at any time through your account portal before the monthly roasting date.
              </p>
              <h4 className="text-on-surface font-semibold tracking-widest text-xs uppercase pt-4">Quality Guarantee</h4>
              <p>
                We guarantee that our coffee scores 85+ on the SCA scale. If a batch does not meet the specified flavor profile, we will replace it free of charge.
              </p>
            </div>
          </section>

          <section className="space-y-8">
            <h3 className="text-3xl font-headline text-primary border-b border-outline-variant/20 pb-4">Cookie Policy</h3>
            <div className="space-y-6 text-on-surface-variant font-light leading-relaxed text-lg">
              <p>
                We use functional cookies to remember your cart and preferred roast levels. These are technical requirements for the roastery interface.
              </p>
            </div>
          </section>
        </div>

        <footer className="mt-32 pt-16 border-t border-outline-variant/10 text-xs text-outline uppercase tracking-widest">
          Last Updated: April 24, 2024
        </footer>
      </div>
    </div>
  );
}
