# GitHub Copilot Instructions

## Project Overview
This is a business website for "Energy Equation LLC", built as a static frontend site using HTMX and Bootstrap CSS for interactivity and styling. The site promotes the business and helps new customers understand the services offered by the business for residential energy codes for the construction industry.

### Mission
Our mission is to bridge the gap between complex energy regulations and practical, on-the-ground construction. We are committed to helping our clients build projects that are not only compliant with Washington's rigorous energy codes but are also models of efficiency and sustainability. We believe that smart, energy-conscious design is the foundation of responsible building.

### Vision
To be the leading consultancy for residential energy code compliance in the Pacific Northwest, known for our technical expertise, practical solutions, and commitment to sustainable building practices.

### Founder
Jonathan P. Jones, the principal consultant, brings a wealth of hands-on experience in building science, energy code development, and construction management. With a deep understanding of the unique challenges in the Pacific Northwest, we provide insights that are both technically sound and economically viable.

### Tagline
"Navigate Energy Regulations with Confidence"

### Core Values
- **Expertise**: We stay at the forefront of energy code developments to provide the most accurate and relevant advice.
- **Practicality**: Our solutions are grounded in real-world construction practices.
- **Sustainability**: We are committed to promoting energy-efficient building practices that benefit both our clients and the environment.
- **Integrity**: We operate with transparency and honesty in all our dealings.

### Business Purpose
- **Target Audience**: Small to medium-sized construction firms, architects, and developers in Washington State.
- **Services**: We provide expert plan reviews and permit application assistance for the Washington State Residential Energy Code (WSEC-R). Our goal is to guide your project toward full compliance, avoiding costly delays and ensuring a smooth path to approval.
- **Value Proposition**: We simplify the complex process of energy code compliance, allowing you to focus on what you do best—building quality homes. Our expertise ensures that your projects meet all regulatory requirements efficiently and effectively.
- **Key Differentiators**: Our deep specialization in Washington State's energy codes, combined with our practical construction experience, sets us apart. We offer personalized service tailored to the unique needs of each project, ensuring that our clients receive the most relevant and actionable advice.

### Ideal Client Profile

### Site Pages
1. **Home** (`/`) - Reflects the company's mission and value proposition
2. **Service** (`/service`) - Detailed information about the services offered
3. **About** (`/about`) - Information about the company and its team
4. **Contact** (`/contact`) - Contact form and business information

### Contact Information
For inquiries about our services or to schedule a consultation, please reach out to us. We look forward to hearing from you.

- **Email**: energyequationllc@gmail.com
- **Phone**: (509) 438.7839
- **Business Hours**: Monday - Friday, 9:00 AM - 5:00 PM (PST)

## Tech Stack
- **Frontend**: HTML, HTMX, Bootstrap 5
- **Deployment**: Static hosting (GitHub Pages, Netlify, Vercel, or similar)

## Code Style & Conventions

### HTML
- Use semantic HTML5 elements
- Keep markup clean and well-structured
- Create reusable components in separate files
- Use Bootstrap utility classes and components for styling
- **Design mobile-first and ensure full responsiveness across all devices**
- Leverage HTMX attributes for dynamic behavior
- Follow accessibility best practices (ARIA labels, semantic structure)
- Utilize Bootstrap's grid system (container, row, col-*) for layouts
- **Always use relative paths** for all links and resources (e.g., `./index.html`, `./images/logo.png`, `./components/navbar.html`)

### Design Principles
- **Professional Construction Aesthetic**: Design should convey trust, expertise, and reliability appropriate for the construction industry
- **Clean and Modern**: Use clean lines, ample white space, and modern layout patterns that feel current without being trendy
- **Sustainability Visual Language**: Incorporate design elements that subtly reinforce themes of energy efficiency and environmental responsibility
- **Color Palette**: Use earth tones, greens, and blues to evoke sustainability and professionalism; avoid overly bright or playful colors
  - **Primary Color**: #0e4d67 (Deep professional blue)
  - **Secondary Color**: #4e912b (Sustainability green)
  - **Dark Text**: #212529 (Near black for readability)
  - **Accent/Highlight**: #eca731 (Warm gold for emphasis)
- **Typography**: Choose strong, legible fonts that convey authority and technical competence
- **Imagery**: Use high-quality images of modern construction, energy-efficient homes, and sustainable building practices
- **Data Visualization**: Present technical information (codes, standards, compliance) in clear, digestible formats
- **Trust Signals**: Include credentials, certifications, and professional affiliations prominently

### JavaScript
- Minimize custom JavaScript; prefer HTMX for interactivity
- Keep JS in separate files in `client/js/`
- Use vanilla JavaScript when needed
- **Contact Form**: Use EmailJS for form submission on the contact page
  - Initialize EmailJS with your public key
  - Configure email service, template, and user IDs
  - Handle form submission with proper validation and user feedback
  - Show loading states and success/error messages

### CSS
- Use Bootstrap 5 as the primary framework
- Include Bootstrap CSS and JS via CDN or local files
- **Follow mobile-first approach with responsive breakpoints (sm, md, lg, xl, xxl)**
- Use Bootstrap utility classes and components; avoid custom CSS when possible
- Customize Bootstrap variables or add custom styles in `css/customizations.css` when needed
- **Color Scheme** (customize Bootstrap theme colors):
  - Primary: #0e4d67 (Deep professional blue)
  - Secondary: #4e912b (Sustainability green)
  - Dark: #212529 (Near black text)
  - Warning/Accent: #eca731 (Warm gold for emphasis)
- **Spacing & Layout**: Use Bootstrap spacing utilities (m-*, p-*, g-*) to create an uncluttered, premium feel
- **Components**: Leverage Bootstrap components (navbar, cards, buttons, forms, etc.) for consistent design
- **Contrast**: Ensure strong contrast for readability and professional appearance

## Project Structure
```
index.html              - Home page
service.html            - Services page
about.html              - About page
contact.html            - Contact page
components/             - Reusable HTML components (navbar, footer, etc.)
css/                    - Stylesheets
  styles.css           - Main stylesheet (Bootstrap + custom)
  customizations.css   - Custom styles and Bootstrap overrides
js/                     - JavaScript files
images/                 - Image assets
.assets/                - Company assets (internal resource - copy to images/ when building)
  JonProfile.jpg       - Founder's profile picture
  EELLC Logo.png       - Company logo
```

**Note**: Files in `.assets/` are internal resources and should be copied to the `images/` folder when building the site.

## Content Guidelines
### Tone & Voice
- **Professional**: Clear, concise, and authoritative without being overly technical
- **Approachable**: Friendly and welcoming, making complex topics understandable
- **Expertise**: Demonstrate deep knowledge and understanding of the subject matter
- **Action-Oriented**: Encourage readers to take meaningful steps toward their goals

### Key Messages to Convey
- **Simplifying Complexity**: We make navigating energy codes straightforward and manageable.
- **Expert Guidance**: Our team has the knowledge and experience to ensure your project's success.
- **Efficiency & Compliance**: We help you achieve compliance quickly, avoiding delays and extra costs.

### Content Focus
- Emphasize the practical benefits of working with Energy Equation LLC
- Highlight the unique challenges of Washington State energy codes and how we address them
- Use case studies or testimonials (if available) to build credibility and trust
- **Sustainability Messaging**: Consistently reinforce the environmental and economic benefits of energy-efficient construction
- **Technical Authority**: Present information with the precision and detail expected by construction professionals
- **ROI Focus**: Connect energy code compliance to tangible business benefits (cost savings, faster approvals, competitive advantage)
- **Visual Storytelling**: Use before/after scenarios, code compliance visuals, and energy efficiency demonstrations
- **Balance Complexity**: Make technical content accessible without oversimplifying—respect the audience's expertise

## Development Guidelines
- Test changes locally before deploying
- Keep the codebase simple and maintainable
- **Ensure fully responsive design optimized for mobile phones, tablets, and desktop**
- Test on multiple device sizes (mobile-first priority)
- **Content should be professional yet approachable**
- **CTAs should be clear and action-oriented**
- **Emphasize quick wins and iterative delivery**
- **Visual Hierarchy**: Establish clear information hierarchy appropriate for busy construction professionals who need to find information quickly
- **Performance**: Optimize for fast loading—construction professionals often access sites from job sites with varying connectivity
- **Brand Consistency**: Maintain consistent visual language that reinforces expertise in energy efficiency and sustainable building
- **Credibility Elements**: Position certifications, experience, and technical qualifications prominently throughout the site

## Version Control
- **Use Git CLI commands** for all version control operations
- Do NOT use GitKraken or other GUI tools
- Common commands:
  - `git add -A` - Stage all changes
  - `git commit -m "message"` - Commit with message
  - `git push` - Push to remote
  - `git status` - Check status
  - `git log --oneline` - View commit history

## Deployment
- Uses Google App Engine
- Configuration in app.yaml
- Build using Docker when needed

## To run on local system
- Use a simple HTTP server to serve the static files
```
python3 -m http.server 8000
