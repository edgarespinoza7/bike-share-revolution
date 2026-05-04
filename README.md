# The Bike Share Revolution 🚲

A mobility data story exploring the global impact of bike-sharing systems. This project was created as part of the **RTVE Data Visualization Course** (Second Challenge) to demonstrate how micro-mobility is transforming urban transportation worldwide.

Visit [The Bike Share Revolution](https://bike-share-revolution.vercel.app/) to explore the live data story.

## 📖 The Narrative

This project is designed as an immersive scrolling experience that takes you through the evolution and current state of global bike-sharing:

- **Global Reach**: Discover how bike networks have expanded across continents.
- **Urban Efficiency**: Real-time data on station availability and dock utilization.
- **Public Wellbeing**: Insights into how bike-sharing promotes healthier, more sustainable cities.
- **Local Data**: An interactive explorer allowing users to dive into specific networks and stations in thousands of cities.

## ✨ Key Features

- **Immersive Storytelling**: A distraction-free, narrative-driven UI built for data consumption.
- **Interactive World Map**: Powered by **Mapbox GL JS**, allowing exploration of thousands of networks globally.
- **Real-time Station Data**: Live integration with the **CityBikes API** for up-to-the-minute bike and dock availability.
- **Responsive Visualization**: Dynamic charts and components that adapt to any screen size.
- **Premium Aesthetics**: A modern, high-contrast design system optimized for readability and visual impact.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Map Implementation**: [Mapbox GL JS](https://www.mapbox.com/)
- **Data Source**: [CityBikes API](https://api.citybik.es/v2/)
- **Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17 or later
- A Mapbox API Token

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/edgarespinoza7/bike-share-revolution.git
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_MAPBOX_TOKEN=your_mapbox_token_here
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

## 📝 Project Context

This application was developed by **Edgar Espinoza** to fulfill the requirements of the second challenge in the **RTVE Data Visualization Course**. The goal was to take raw mobility data and transform it into a compelling visual narrative that is both informative and engaging.

## 🙏 Acknowledgments

- **RTVE** for the data visualization training and inspiration.
- **CityBikes API** for providing the open-source data that powers this story.
- **Mapbox** for the powerful mapping tools.

---
A mobility data story by [Edgar Espinoza](https://www.linkedin.com/in/edgarespinozadev/)
