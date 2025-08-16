class TreeGenerator {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.settings = {
            treeSize: 200,
            branchCount: 15,
            hasLeaves: true,
            trunkColor: '#8B4513',
            leafColor: '#228B22',
            hasGrass: true
        };
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.generateTree();
    }
    
    setupEventListeners() {
        // Размер дерева
        const treeSizeSlider = document.getElementById('treeSize');
        const treeSizeValue = document.getElementById('treeSizeValue');
        
        treeSizeSlider.addEventListener('input', (e) => {
            this.settings.treeSize = parseInt(e.target.value);
            treeSizeValue.textContent = e.target.value;
            this.generateTree();
        });
        
        // Количество ветвей
        const branchCountSlider = document.getElementById('branchCount');
        const branchCountValue = document.getElementById('branchCountValue');
        
        branchCountSlider.addEventListener('input', (e) => {
            this.settings.branchCount = parseInt(e.target.value);
            branchCountValue.textContent = e.target.value;
            this.generateTree();
        });
        
        // Наличие листьев
        const hasLeavesCheckbox = document.getElementById('hasLeaves');
        hasLeavesCheckbox.addEventListener('change', (e) => {
            this.settings.hasLeaves = e.target.checked;
            this.generateTree();
        });
        
        // Цвет ствола
        const trunkColorPicker = document.getElementById('trunkColor');
        trunkColorPicker.addEventListener('change', (e) => {
            this.settings.trunkColor = e.target.value;
            this.generateTree();
        });
        
        // Цвет листьев
        const leafColorPicker = document.getElementById('leafColor');
        leafColorPicker.addEventListener('change', (e) => {
            this.settings.leafColor = e.target.value;
            this.generateTree();
        });
        
        // Наличие травы
        const hasGrassCheckbox = document.getElementById('hasGrass');
        hasGrassCheckbox.addEventListener('change', (e) => {
            this.settings.hasGrass = e.target.checked;
            this.generateTree();
        });
        
        // Кнопки
        const generateBtn = document.getElementById('generateBtn');
        const randomBtn = document.getElementById('randomBtn');
        
        generateBtn.addEventListener('click', () => {
            this.generateTree();
        });
        
        randomBtn.addEventListener('click', () => {
            this.generateRandomTree();
        });
    }
    
    generateRandomTree() {
        // Случайные настройки
        this.settings.treeSize = Math.floor(Math.random() * 300) + 100;
        this.settings.branchCount = Math.floor(Math.random() * 45) + 5;
        this.settings.hasLeaves = Math.random() > 0.3;
        this.settings.hasGrass = Math.random() > 0.2;
        
        // Случайные цвета
        const trunkColors = ['#8B4513', '#A0522D', '#CD853F', '#D2691E', '#B8860B'];
        const leafColors = ['#228B22', '#32CD32', '#90EE90', '#98FB98', '#00FF7F'];
        
        this.settings.trunkColor = trunkColors[Math.floor(Math.random() * trunkColors.length)];
        this.settings.leafColor = leafColors[Math.floor(Math.random() * leafColors.length)];
        
        // Обновляем UI
        document.getElementById('treeSize').value = this.settings.treeSize;
        document.getElementById('treeSizeValue').textContent = this.settings.treeSize;
        document.getElementById('branchCount').value = this.settings.branchCount;
        document.getElementById('branchCountValue').textContent = this.settings.branchCount;
        document.getElementById('hasLeaves').checked = this.settings.hasLeaves;
        document.getElementById('trunkColor').value = this.settings.trunkColor;
        document.getElementById('leafColor').value = this.settings.leafColor;
        document.getElementById('hasGrass').checked = this.settings.hasGrass;
        
        this.generateTree();
    }
    
    generateTree() {
        this.clearCanvas();
        this.drawBackground();
        
        if (this.settings.hasGrass) {
            this.drawGrass();
        }
        
        this.drawTree();
    }
    
    clearCanvas() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
    
    drawBackground() {
        // Градиентное небо
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
        gradient.addColorStop(0, '#87CEEB');
        gradient.addColorStop(0.7, '#98FB98');
        gradient.addColorStop(1, '#90EE90');
        
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }
    
    drawGrass() {
        const grassHeight = 60;
        const grassY = this.canvas.height - grassHeight;
        
        // Основная трава
        this.ctx.fillStyle = '#228B22';
        this.ctx.fillRect(0, grassY, this.canvas.width, grassHeight);
        
        // Детали травы
        this.ctx.strokeStyle = '#32CD32';
        this.ctx.lineWidth = 2;
        
        for (let i = 0; i < 100; i++) {
            const x = Math.random() * this.canvas.width;
            const y = grassY + Math.random() * grassHeight;
            const height = 10 + Math.random() * 20;
            
            this.ctx.beginPath();
            this.ctx.moveTo(x, y);
            this.ctx.lineTo(x + (Math.random() - 0.5) * 10, y - height);
            this.ctx.stroke();
        }
    }
    
    drawTree() {
        const centerX = this.canvas.width / 2;
        const baseY = this.settings.hasGrass ? this.canvas.height - 60 : this.canvas.height;
        
        // Рисуем ствол
        this.drawTrunk(centerX, baseY);
        
        // Рисуем ветви
        this.drawBranches(centerX, baseY - this.settings.treeSize * 0.3, this.settings.treeSize * 0.7, -Math.PI / 2, 0);
        
        // Рисуем листья если включены
        if (this.settings.hasLeaves) {
            this.drawLeaves(centerX, baseY - this.settings.treeSize * 0.3, this.settings.treeSize * 0.7);
        }
    }
    
    drawTrunk(centerX, baseY) {
        const trunkHeight = this.settings.treeSize * 0.3;
        const trunkWidth = this.settings.treeSize * 0.08;
        
        this.ctx.fillStyle = this.settings.trunkColor;
        this.ctx.fillRect(centerX - trunkWidth / 2, baseY - trunkHeight, trunkWidth, trunkHeight);
        
        // Добавляем текстуру ствола
        this.ctx.strokeStyle = this.darkenColor(this.settings.trunkColor, 0.3);
        this.ctx.lineWidth = 1;
        
        for (let i = 0; i < 5; i++) {
            const y = baseY - trunkHeight + i * trunkHeight / 5;
            this.ctx.beginPath();
            this.ctx.moveTo(centerX - trunkWidth / 2, y);
            this.ctx.lineTo(centerX + trunkWidth / 2, y);
            this.ctx.stroke();
        }
    }
    
    drawBranches(x, y, length, angle, depth) {
        if (depth >= this.settings.branchCount || length < 10) {
            return;
        }
        
        const endX = x + Math.cos(angle) * length;
        const endY = y + Math.sin(angle) * length;
        
        // Рисуем ветку
        this.ctx.strokeStyle = this.settings.trunkColor;
        this.ctx.lineWidth = Math.max(1, length * 0.1);
        this.ctx.lineCap = 'round';
        
        this.ctx.beginPath();
        this.ctx.moveTo(x, y);
        this.ctx.lineTo(endX, endY);
        this.ctx.stroke();
        
        // Рекурсивно рисуем подветки
        const branchCount = 2 + Math.floor(Math.random() * 3);
        const angleSpread = Math.PI / 4;
        
        for (let i = 0; i < branchCount; i++) {
            const newAngle = angle + (Math.random() - 0.5) * angleSpread;
            const newLength = length * (0.6 + Math.random() * 0.2);
            const newDepth = depth + 1;
            
            this.drawBranches(endX, endY, newLength, newAngle, newDepth);
        }
    }
    
    drawLeaves(centerX, centerY, radius) {
        const leafCount = Math.floor(radius * 0.5);
        
        for (let i = 0; i < leafCount; i++) {
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * radius;
            const x = centerX + Math.cos(angle) * distance;
            const y = centerY + Math.sin(angle) * distance;
            const size = 3 + Math.random() * 8;
            
            this.drawLeaf(x, y, size, angle);
        }
    }
    
    drawLeaf(x, y, size, angle) {
        this.ctx.save();
        this.ctx.translate(x, y);
        this.ctx.rotate(angle);
        
        // Рисуем лист в форме эллипса
        this.ctx.fillStyle = this.settings.leafColor;
        this.ctx.beginPath();
        this.ctx.ellipse(0, 0, size, size * 0.6, 0, 0, Math.PI * 2);
        this.ctx.fill();
        
        // Добавляем прожилку
        this.ctx.strokeStyle = this.darkenColor(this.settings.leafColor, 0.4);
        this.ctx.lineWidth = 1;
        this.ctx.beginPath();
        this.ctx.moveTo(-size, 0);
        this.ctx.lineTo(size, 0);
        this.ctx.stroke();
        
        this.ctx.restore();
    }
    
    darkenColor(color, factor) {
        const hex = color.replace('#', '');
        const r = Math.max(0, parseInt(hex.substr(0, 2), 16) * (1 - factor));
        const g = Math.max(0, parseInt(hex.substr(2, 2), 16) * (1 - factor));
        const b = Math.max(0, parseInt(hex.substr(4, 2), 16) * (1 - factor));
        
        return `rgb(${Math.floor(r)}, ${Math.floor(g)}, ${Math.floor(b)})`;
    }
}

// Инициализация приложения
document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('treeCanvas');
    new TreeGenerator(canvas);
});

