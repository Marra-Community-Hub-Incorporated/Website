import { motion } from 'motion/react';
import { SectionHeader } from '../components/SectionHeader';
import { MapPin, Phone, Mail, Clock, Accessibility } from 'lucide-react';

export function Contact() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="page-hero-background bg-primary text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">Contact Us</h1>
            <p className="text-xl text-primary-foreground/90 leading-relaxed">
              We're here to help. Whether you're seeking support, have questions, or want to
              partner with us, we'd love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-8">Get in Touch</h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Location</h3>
                    <p className="text-muted-foreground">
                      Caulfield South, VIC<br />
                      Glen Eira, Australia
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      Focused on Caulfield South as our primary local area
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Phone</h3>
                    <div className="text-muted-foreground space-y-1">
                      <a href="tel:+61421803285" className="block hover:text-primary transition-colors">
                        Main: 0421 803 285
                      </a>
                      <a href="tel:+61433212855" className="block hover:text-primary transition-colors">
                        0433 212 855
                      </a>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      Monday to Friday, 9:00 AM - 5:00 PM
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Email</h3>
                    <a href="mailto:hello@marrahub.com.au" className="text-muted-foreground hover:text-primary transition-colors">
                      hello@marrahub.com.au
                    </a>
                    <p className="text-sm text-muted-foreground mt-1">
                      We typically respond within 1-2 business days
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Centre Hours</h3>
                    <div className="text-muted-foreground space-y-1">
                      <p>Monday - Friday: 9:00 AM - 5:00 PM</p>
                      <p>Saturday: 10:00 AM - 2:00 PM</p>
                      <p>Sunday: Closed</p>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      Some programs run outside these hours
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-muted/50 rounded-xl p-6 border border-border">
                <h3 className="font-semibold mb-3">For Urgent Matters</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  If you're experiencing a crisis or urgent situation, please contact:
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Emergency Services: <a href="tel:000" className="text-primary hover:underline">000</a></li>
                  <li>Lifeline: <a href="tel:131114" className="text-primary hover:underline">13 11 14</a></li>
                  <li>Beyond Blue: <a href="tel:1300224636" className="text-primary hover:underline">1300 22 4636</a></li>
                </ul>
              </div>
            </motion.div>

            {/* Contact card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-card rounded-xl p-8 border border-border h-fit"
            >
              <h2 className="text-2xl font-bold mb-4">Send Us a Message</h2>
              <p className="text-muted-foreground mb-6">
                The quickest way to reach us is by email. Tell us a little about what
                you need and we'll get back to you within 1-2 business days.
              </p>
              <a
                href="mailto:hello@marrahub.com.au"
                className="inline-flex items-center justify-center gap-2 w-full px-6 py-4 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
              >
                <Mail size={20} />
                Email hello@marrahub.com.au
              </a>
              <p className="text-sm text-muted-foreground mt-4">
                Prefer to call? Reach us on{' '}
                <a href="tel:+61421803285" className="text-primary hover:underline">0421 803 285</a>,
                Monday to Friday, 9:00 AM - 5:00 PM.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Accessibility Information */}
      <section id="accessibility" className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Accessibility & Inclusion"
            description="We're committed to ensuring our services and facilities are accessible to everyone."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-card rounded-xl p-6 border border-border"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Accessibility className="text-primary" size={24} />
              </div>
              <h3 className="font-semibold mb-3">Physical Accessibility</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Wheelchair accessible entrances and facilities</li>
                <li>• Accessible parking spaces available</li>
                <li>• Accessible toilets and changing facilities</li>
                <li>• Lifts and ramps throughout the building</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-card rounded-xl p-6 border border-border"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Mail className="text-primary" size={24} />
              </div>
              <h3 className="font-semibold mb-3">Communication Support</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Interpreter services available on request</li>
                <li>• Large print materials available</li>
                <li>• Communication assistance for those who need it</li>
                <li>• Alternative formats provided as needed</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-card rounded-xl p-6 border border-border"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Clock className="text-primary" size={24} />
              </div>
              <h3 className="font-semibold mb-3">Flexible Support</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Reasonable adjustments made as needed</li>
                <li>• Flexible program scheduling options</li>
                <li>• Support workers welcome to attend with you</li>
                <li>• One-on-one assistance available</li>
              </ul>
            </motion.div>
          </div>

          <div className="mt-8 bg-card rounded-xl p-8 border border-border text-center">
            <h3 className="text-xl font-semibold mb-4">Need Specific Accommodations?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Please let us know if you have specific accessibility needs or require accommodations.
              We'll work with you to ensure you can fully participate in our programs and services.
            </p>
            <a
              href="mailto:hello@marrahub.com.au"
              className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
            >
              Contact Accessibility Team
            </a>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-20 bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Our Service Areas"
            description="Currently serving communities across Glen Eira."
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-background rounded-xl p-6">
              <h3 className="font-semibold mb-3">Current Service Area</h3>
              <p className="text-muted-foreground">
                Our primary service area is currently focused on Caulfield South, where we are
                building the first stage of MARRA's local community presence.
              </p>
            </div>

            <div className="bg-background rounded-xl p-6">
              <h3 className="font-semibold mb-3">Expansion Plans</h3>
              <p className="text-muted-foreground">
                Right now, we are working closely with Glen Eira Council and local community
                partners as we explore how MARRA can grow into a more interactive community
                presence, with future programs, events, and spaces that bring people together.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
