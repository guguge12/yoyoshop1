/**
 * 个人主页 - JavaScript交互效果
 */

// ===== DOM加载完成后初始化 =====
document.addEventListener('DOMContentLoaded', function () {
  initLoading();
  initBackgroundAnimation();
  initBackToTop();
  initLinkButtons();
  initParallaxEffect();
  initShareButton();
});

/**
 * 加载动画
 */
function initLoading() {
  const loading = document.querySelector('.loading');
  if (!loading) return;

  // 页面加载完成后隐藏loading
  window.addEventListener('load', function () {
    setTimeout(() => {
      loading.classList.add('hidden');
      // 移除loading元素
      setTimeout(() => {
        loading.remove();
      }, 500);
    }, 500);
  });

  // 备用：3秒后强制隐藏
  setTimeout(() => {
    loading.classList.add('hidden');
    setTimeout(() => {
      loading.remove();
    }, 500);
  }, 3000);
}

/**
 * 动态背景动画 - 粒子效果
 */
function initBackgroundAnimation() {
  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let animationId;

  // 设置canvas尺寸
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
  }

  // 初始化粒子
  function initParticles() {
    particles = [];
    const particleCount = Math.min(80, Math.floor(window.innerWidth / 15));

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 3 + 1,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
        opacity: Math.random() * 0.5 + 0.2
      });
    }
  }

  // 绘制粒子
  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(particle => {
      // 移动粒子
      particle.x += particle.speedX;
      particle.y += particle.speedY;

      // 边界检测
      if (particle.x < 0 || particle.x > canvas.width) particle.speedX *= -1;
      if (particle.y < 0 || particle.y > canvas.height) particle.speedY *= -1;

      // 绘制粒子
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 182, 193, ${particle.opacity})`;
      ctx.fill();

      // 粒子之间连线
      particles.forEach(otherParticle => {
        const dx = particle.x - otherParticle.x;
        const dy = particle.y - otherParticle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 120) {
          ctx.beginPath();
          ctx.moveTo(particle.x, particle.y);
          ctx.lineTo(otherParticle.x, otherParticle.y);
          ctx.strokeStyle = `rgba(255, 182, 193, ${0.1 * (1 - distance / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      });
    });

    // 添加渐变背景效果
    const gradient = ctx.createRadialGradient(
      canvas.width / 2, canvas.height / 2, 0,
      canvas.width / 2, canvas.height / 2, canvas.width / 2
    );
    gradient.addColorStop(0, 'rgba(255, 182, 193, 0.03)');
    gradient.addColorStop(1, 'transparent');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  // 动画循环
  function animate() {
    drawParticles();
    animationId = requestAnimationFrame(animate);
  }

  // 启动
  resizeCanvas();
  animate();

  // 窗口大小改变时重新初始化
  let resizeTimeout;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(resizeCanvas, 200);
  });

  // 页面隐藏时暂停动画
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      cancelAnimationFrame(animationId);
    } else {
      animate();
    }
  });
}

/**
 * 返回顶部按钮
 */
function initBackToTop() {
  const backToTop = document.getElementById('backToTop');
  if (!backToTop) return;

  // 滚动检测
  window.addEventListener('scroll', function () {
    if (window.scrollY > 300) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  // 点击事件
  backToTop.addEventListener('click', function () {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // 添加触摸设备支持
  let touchStartY = 0;
  window.addEventListener('touchstart', function (e) {
    touchStartY = e.touches[0].pageY;
  });

  window.addEventListener('touchend', function (e) {
    const touchEndY = e.changedTouches[0].pageY;
    if (touchStartY - touchEndY > 50 && window.scrollY > 300) {
      backToTop.classList.add('visible');
    }
  });
}

/**
 * 链接按钮动画
 */
function initLinkButtons() {
  const links = document.querySelectorAll('.link-button');

  links.forEach(link => {
    // 鼠标进入效果
    link.addEventListener('mouseenter', function (e) {
      this.style.transform = 'translateY(-3px) scale(1.02)';
    });

    // 鼠标离开效果
    link.addEventListener('mouseleave', function (e) {
      this.style.transform = 'translateY(0) scale(1)';
    });

    // 点击波纹效果
    link.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      ripple.style.cssText = `
                position: absolute;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                pointer-events: none;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
            `;

      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';

      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);

      setTimeout(() => ripple.remove(), 600);
    });
  });

  // 添加波纹动画样式
  const style = document.createElement('style');
  style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
  document.head.appendChild(style);
}

/**
 * 视差效果
 */
function initParallaxEffect() {
  const avatar = document.querySelector('.avatar');
  const heroBackground = document.querySelector('.hero-background');

  if (!heroBackground) return;

  let ticking = false;

  window.addEventListener('scroll', function () {
    if (!ticking) {
      requestAnimationFrame(function () {
        const scrolled = window.scrollY;
        const rate = scrolled * 0.3;

        if (avatar) {
          avatar.style.transform = `translateY(${rate * 0.2}px) scale(${1 + scrolled * 0.0005})`;
        }

        heroBackground.style.transform = `translateY(${rate}px)`;

        ticking = false;
      });

      ticking = true;
    }
  });
}

/**
 * 平滑滚动到指定元素
 */
function scrollToElement(selector) {
  const element = document.querySelector(selector);
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
}

/**
 * 复制到剪贴板功能
 */
function copyToClipboard(text) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => {
      showNotification('已复制到剪贴板');
    }).catch(() => {
      fallbackCopyToClipboard(text);
    });
  } else {
    fallbackCopyToClipboard(text);
  }
}

function fallbackCopyToClipboard(text) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.opacity = '0';
  document.body.appendChild(textArea);
  textArea.select();

  try {
    document.execCommand('copy');
    showNotification('已复制到剪贴板');
  } catch (err) {
    console.error('复制失败:', err);
  }

  document.body.removeChild(textArea);
}

/**
 * 显示通知
 */
function showNotification(message) {
  // 移除已存在的通知
  const existingNotification = document.querySelector('.notification');
  if (existingNotification) {
    existingNotification.remove();
  }

  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.textContent = message;
  notification.style.cssText = `
        position: fixed;
        bottom: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: var(--primary-color, #6366f1);
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        font-size: 14px;
        z-index: 1000;
        animation: notificationFadeIn 0.3s ease, notificationFadeOut 0.3s ease 2s forwards;
    `;

  // 添加动画样式
  if (!document.querySelector('#notificationStyles')) {
    const style = document.createElement('style');
    style.id = 'notificationStyles';
    style.textContent = `
            @keyframes notificationFadeIn {
                from { opacity: 0; transform: translateX(-50%) translateY(10px); }
                to { opacity: 1; transform: translateX(-50%) translateY(0); }
            }
            @keyframes notificationFadeOut {
                from { opacity: 1; }
                to { opacity: 0; }
            }
        `;
    document.head.appendChild(style);
  }

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.remove();
  }, 2300);
}

/**
 * 节流函数
 */
function throttle(func, limit) {
  let inThrottle;
  return function () {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

/**
 * 防抖函数
 */
function debounce(func, wait) {
  let timeout;
  return function () {
    const context = this;
    const args = arguments;
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(context, args), wait);
  };
}

// ===== 控制台欢迎信息 =====
console.log('%c🎉 欢迎访问个人主页!', 'font-size: 20px; font-weight: bold; color: #6366f1;');
console.log('%cMade with ❤️', 'font-size: 12px; color: #a1a1aa;');

/**
 * 分享按钮功能
 */
function initShareButton() {
  const shareButton = document.getElementById('shareButton');
  const shareModal = document.getElementById('shareModal');
  const shareClose = document.getElementById('shareClose');
  const copyLinkBtn = document.getElementById('copyLinkBtn');

  if (!shareButton || !shareModal || !shareClose) return;

  // 点击分享按钮显示弹窗
  shareButton.addEventListener('click', function () {
    shareModal.classList.add('show');
    document.body.style.overflow = 'hidden';
  });

  // 点击关闭按钮隐藏弹窗
  shareClose.addEventListener('click', function () {
    shareModal.classList.remove('show');
    document.body.style.overflow = '';
  });

  // 点击弹窗外部区域隐藏弹窗
  shareModal.addEventListener('click', function (e) {
    if (e.target === shareModal) {
      shareModal.classList.remove('show');
      document.body.style.overflow = '';
    }
  });

  // 按ESC键关闭弹窗
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && shareModal.classList.contains('show')) {
      shareModal.classList.remove('show');
      document.body.style.overflow = '';
    }
  });

  // 复制网页链接
  if (copyLinkBtn) {
    copyLinkBtn.addEventListener('click', function () {
      const link = 'https://www.yoyoyw.shop/';
      copyToClipboard(link, copyLinkBtn);
    });
  }
}

/**
 * 复制到剪贴板
 */
function copyToClipboard(text, button) {
  navigator.clipboard.writeText(text).then(function () {
    // 保存原始文字
    const originalText = button.textContent;
    // 改为复制成功
    button.textContent = '复制成功!';
    // 2秒后恢复
    setTimeout(function () {
      button.textContent = originalText;
    }, 2000);
  }).catch(function () {
    // 降级方案
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      const originalText = button.textContent;
      button.textContent = '复制成功!';
      setTimeout(function () {
        button.textContent = originalText;
      }, 2000);
    } catch (err) {
      button.textContent = '复制失败';
    }
    document.body.removeChild(textArea);
  });
}
