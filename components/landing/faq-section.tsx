"use client"

import * as React from "react"
import { motion } from "framer-motion"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "How do I search for my lost item?",
    answer: "Simply enter the bus or train number, route, and approximate date when you lost your item. Our system will search through all reported found items and show you potential matches.",
  },
  {
    question: "Is there a fee for using LostBag Finder?",
    answer: "No, our basic search and claim service is completely free for passengers. We believe everyone deserves to find their lost belongings without any financial burden.",
  },
  {
    question: "How quickly are found items reported?",
    answer: "Our transport staff report found items in real-time using our mobile app. Most items are logged within minutes of being found, ensuring the highest chance of recovery.",
  },
  {
    question: "What information do I need to claim my item?",
    answer: "You will need to provide proof of ownership such as a description of unique features, receipts, photos, or any other documentation that verifies the item belongs to you.",
  },
  {
    question: "How long are items kept before disposal?",
    answer: "Found items are kept for 90 days. After this period, unclaimed items may be donated to charity or disposed of according to local regulations.",
  },
  {
    question: "Can I report a found item as a passenger?",
    answer: "Yes! If you find an item left behind by another passenger, you can report it through our platform. Simply hand it to the driver or staff and they will log it in our system.",
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="py-20 bg-background scroll-mt-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about our lost and found service
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="glass rounded-xl border border-border/50 px-6 data-[state=open]:border-primary/30"
              >
                <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
