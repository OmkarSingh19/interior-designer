/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        background: '#f5f2ed',
        ink: '#1f1b19',
        neutral: '#d9d3c7',
        accent: '#c7a774'
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Montserrat', 'sans-serif']
      },
      boxShadow: {
        soft: '0 24px 60px rgba(31, 27, 25, 0.1)'
      },
      backgroundImage: {
        'gradient-luxury': 'radial-gradient(circle at top, #fdf8f1 0%, #f5f2ed 45%, #ece7df 100%)',
        'gradient-amber': 'radial-gradient(circle, rgba(199, 167, 116, 0.45) 0%, rgba(199, 167, 116, 0.08) 55%, transparent 75%)',
        'texture-linen': "url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAB3RJTUUH5AQIDzwMjEqn4wAAAB1pVFh0Q29tbWVudAAAAAAAvK6ymQAAAAd0SU1FB+QECBEJGqtiTnEAAAA8SURBVCjPY/z//z8DJYCJgUxAFYwMjIwk0P///w8i7L9//z8GEGAnGNgYGBg+P///w8DAwMjI0NAAMhG1z4SUZZgAAAABJRU5ErkJggg==')"
      }
    }
  },
  plugins: []
};
