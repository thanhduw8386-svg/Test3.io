// =======================
// Chart Doughnut Email Spoofing
// =======================
const ctx = document.getElementById('emailChart').getContext('2d');

const data = {
  labels: [
    'Đã nhận email giả',
    'Chưa nhận',
    'Hiểu dấu hiệu',
    'Không biết'
  ],
  datasets: [{
    label: 'Khảo sát email giả mạo',
    data: [20, 80, 50, 20],
    backgroundColor: [
      '#ff6384',
      '#36a2eb',
      '#ffcd56',
      '#4bc0c0'
    ],
    borderColor: '#0e1621',
    borderWidth: 2,
    hoverOffset: 20,
    hoverBorderWidth: 4,
    hoverBorderColor: '#ffffff'
  }]
};

const config = {
  type: 'doughnut',
  data: data,
  options: {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#fff',
          font: { size: 14 }
        }
      },
      tooltip: {
        enabled: true,
        backgroundColor: '#333',
        titleColor: '#ff9f1c',
        bodyColor: '#fff',
        bodyFont: { size: 14 },
        callbacks: {
          label: function(context) {
            const details = {
              'Đã nhận email giả': '20% sinh viên đã nhận email giả mạo.',
              'Chưa nhận': '80% chưa gặp email lạ.',
              'Hiểu dấu hiệu': '50% nhận diện được dấu hiệu email giả.',
              'Không biết': '20% không biết cách nhận diện.'
            };
            return details[context.label] || context.label;
          }
        }
      }
    },
    animation: {
      animateScale: true,
      animateRotate: true,
      duration: 1200,
      easing: 'easeOutCubic'
    }
  }
};

const emailChart = new Chart(ctx, config);

// =======================
// Slide-in animation cho nội dung và chart
// =======================
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.hover-slide, .chart-hover-slide').forEach(el => observer.observe(el));
