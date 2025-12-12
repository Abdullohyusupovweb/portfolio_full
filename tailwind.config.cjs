module.exports = {
  content: ['./index.html','./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors:{bg:'#0b0f1a',card:'#0f1724',neon:'#6ee7f1',accent1:'#7c3aed',accent2:'#06b6d4'},
      boxShadow:{'neon-sm':'0 4px 24px rgba(124,58,237,0.12),0 0 28px rgba(6,182,212,0.06)'}
    }
  },
  plugins:[]
}