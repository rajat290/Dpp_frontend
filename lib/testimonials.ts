/* Real customer quotes only. Add an entry once the person has approved the words and the photo in writing.
   The section on the home page stays hidden while this list is empty. */
export type Testimonial = { quote: string; name: string; role: string; company: string; photo: string };
export const testimonials: Testimonial[] = [];
