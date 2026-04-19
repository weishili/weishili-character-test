// MBTI测试网站核心逻辑

// 页面导航控制
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetPage = link.getAttribute('data-page');
            
            // 更新导航链接状态
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // 显示目标页面
            pages.forEach(page => {
                page.classList.remove('active');
                if (page.id === targetPage) {
                    page.classList.add('active');
                }
            });
        });
    });
    
    // 开始测试按钮
    document.getElementById('start-test-btn').addEventListener('click', () => {
        navLinks.forEach(link => {
            if (link.getAttribute('data-page') === 'test') {
                link.click();
            }
        });
        startTest();
    });
    
    // 重新测试按钮
    document.getElementById('retake-test-btn').addEventListener('click', () => {
        startTest();
        navLinks.forEach(link => {
            if (link.getAttribute('data-page') === 'test') {
                link.click();
            }
        });
    });
    
    // 分享结果按钮
    document.getElementById('share-result-btn').addEventListener('click', shareResult);
}

// 测试数据和逻辑
let currentQuestion = 0;
let answers = [];

// MBTI测试题目
const questions = [
    { text: "我更倾向于：", type: "EI", options: ["独自思考", "与他人讨论"] },
    { text: "我更注重：", type: "SN", options: ["具体事实", "抽象概念"] },
    { text: "做决定时，我更依赖：", type: "TF", options: ["逻辑分析", "个人感受"] },
    { text: "我更喜欢：", type: "JP", options: ["有计划的生活", "灵活的生活"] },
    { text: "在社交场合，我通常是：", type: "EI", options: ["安静的观察者", "活跃的参与者"] },
    { text: "我更相信：", type: "SN", options: ["经验和实际", "灵感和可能性"] },
    { text: "我更重视：", type: "TF", options: ["公平和客观", "和谐和体谅"] },
    { text: "我处理任务时：", type: "JP", options: ["提前完成", "临近截止日期完成"] },
    { text: "我获取能量的方式是：", type: "EI", options: ["独处", "与他人相处"] },
    { text: "我更关注：", type: "SN", options: ["细节和当下", "整体和未来"] },
    { text: "我做决定的方式是：", type: "TF", options: ["理性分析", "考虑他人感受"] },
    { text: "我对生活的态度是：", type: "JP", options: ["有组织有计划", "随遇而安"] },
    { text: "我更倾向于：", type: "EI", options: ["倾听多于表达", "表达多于倾听"] },
    { text: "我学习新事物时：", type: "SN", options: ["从具体例子开始", "从理论概念开始"] },
    { text: "我评价他人时：", type: "TF", options: ["基于客观标准", "基于个人关系"] },
    { text: "我面对变化时：", type: "JP", options: ["需要时间适应", "容易适应"] },
    { text: "我在团队中更像是：", type: "EI", options: ["安静的贡献者", "活跃的领导者"] },
    { text: "我更感兴趣的是：", type: "SN", options: ["实际应用", "理论探索"] },
    { text: "我解决问题时：", type: "TF", options: ["注重逻辑和效率", "注重人际关系"] },
    { text: "我的生活方式是：", type: "JP", options: ["结构化的", "自由灵活的"] },
    { text: "我更享受：", type: "EI", options: ["深度的一对一交流", "广泛的社交活动"] },
    { text: "我看待事物时：", type: "SN", options: ["看到具体细节", "看到整体模式"] },
    { text: "我与人交往时：", type: "TF", options: ["直接坦诚", "委婉含蓄"] },
    { text: "我做计划时：", type: "JP", options: ["详细具体", "大致框架"] },
    { text: "我在人群中：", type: "EI", options: ["可能感到疲惫", "感到精力充沛"] },
    { text: "我更相信：", type: "SN", options: ["可测量的事实", "直觉和预感"] },
    { text: "我处理冲突时：", type: "TF", options: ["直接面对", "避免冲突"] },
    { text: "我对时间的态度：", type: "JP", options: ["严格遵守时间", "灵活安排时间"] },
    { text: "我更倾向于：", type: "EI", options: ["内省和反思", "行动和参与"] },
    { text: "我获取信息的方式：", type: "SN", options: ["通过感官体验", "通过想象和联想"] },
    { text: "我做选择时：", type: "TF", options: ["基于理性判断", "基于个人价值观"] },
    { text: "我完成任务时：", type: "JP", options: ["彻底完成", "留有余地"] },
    { text: "我与陌生人交流时：", type: "EI", options: ["可能感到拘谨", "轻松自如"] },
    { text: "我思考问题时：", type: "SN", options: ["从具体到抽象", "从抽象到具体"] },
    { text: "我评价自己时：", type: "TF", options: ["客观理性", "主观感性"] },
    { text: "我对环境的要求：", type: "JP", options: ["整洁有序", "灵活随意"] },
    { text: "我更关注：", type: "EI", options: ["自己的内心世界", "外部的人和事"] },
    { text: "我更重视：", type: "SN", options: ["实用性", "创新性"] },
    { text: "我与人合作时：", type: "TF", options: ["注重效率和结果", "注重和谐和过程"] },
    { text: "我面对选择时：", type: "JP", options: ["快速做决定", "犹豫权衡"] }
];

// MBTI类型分析
const personalityTypes = {
    ISTJ: {
        name: "物流师型人格",
        description: "ISTJ型的人是实际、逻辑、现实、负责的人。他们重视传统和秩序，喜欢结构化的环境，并且致力于完成任务。他们是可靠的、有条理的，并且通常是优秀的组织者。"
    },
    ISFJ: {
        name: "守卫者型人格",
        description: "ISFJ型的人是温暖、体贴、有责任心的人。他们重视和谐和稳定，善于照顾他人，并且对自己的职责非常认真。他们是忠诚的朋友和家人，总是愿意提供帮助。"
    },
    INFJ: {
        name: "提倡者型人格",
        description: "INFJ型的人是理想主义、有洞察力、有同情心的人。他们重视深度和意义，善于理解他人的感受和动机，并且致力于帮助他人实现潜力。他们是坚定的价值观持有者，总是追求更高的目标。"
    },
    INTJ: {
        name: "建筑师型人格",
        description: "INTJ型的人是独立、创新、有战略思维的人。他们重视逻辑和理性，善于分析复杂问题，并且总是寻求改进的方法。他们是天生的领导者和规划者，总是着眼于长远目标。"
    },
    ISTP: {
        name: "鉴赏家型人格",
        description: "ISTP型的人是灵活、实际、善于动手的人。他们重视行动和经验，善于解决具体问题，并且享受挑战和冒险。他们是天生的问题解决者，总是能够在压力下保持冷静。"
    },
    ISFP: {
        name: "探险家型人格",
        description: "ISFP型的人是敏感、灵活、富有艺术气质的人。他们重视个人体验和自由，善于表达自己的情感，并且对周围的世界充满好奇心。他们是天生的艺术家和创造者，总是能够发现生活中的美。"
    },
    INFP: {
        name: "调停者型人格",
        description: "INFP型的人是理想主义、敏感、富有同情心的人。他们重视个人价值和意义，善于理解他人的感受，并且致力于创造一个更美好的世界。他们是天生的梦想家和思想家，总是追求真理和正义。"
    },
    INTP: {
        name: "逻辑学家型人格",
        description: "INTP型的人是理性、好奇、善于分析的人。他们重视知识和逻辑，善于解决复杂的理论问题，并且总是寻求理解事物的本质。他们是天生的思想家和发明家，总是能够提出新颖的观点。"
    },
    ESTP: {
        name: "企业家型人格",
        description: "ESTP型的人是活跃、实际、善于社交的人。他们重视行动和结果，善于抓住机会，并且享受竞争和挑战。他们是天生的领导者和推动者，总是能够在危机中保持冷静。"
    },
    ESFP: {
        name: "表演者型人格",
        description: "ESFP型的人是热情、活泼、善于社交的人。他们重视快乐和体验，善于表达自己的情感，并且总是能够让周围的人感到愉快。他们是天生的表演者和社交家，总是能够吸引他人的注意。"
    },
    ENFP: {
        name: "竞选者型人格",
        description: "ENFP型的人是热情、创意、富有洞察力的人。他们重视个人成长和意义，善于理解他人的感受，并且总是充满新的想法。他们是天生的激励者和领导者，总是能够激发他人的潜力。"
    },
    ENTP: {
        name: "辩论家型人格",
        description: "ENTP型的人是聪明、好奇、善于辩论的人。他们重视创新和挑战，善于发现问题的解决方案，并且总是喜欢探索新的可能性。他们是天生的思想家和发明家，总是能够提出独特的观点。"
    },
    ESTJ: {
        name: "总经理型人格",
        description: "ESTJ型的人是实际、逻辑、有组织的人。他们重视秩序和效率，善于管理和领导，并且总是能够完成任务。他们是天生的领导者和组织者，总是能够确保事情顺利进行。"
    },
    ESFJ: {
        name: "执政官型人格",
        description: "ESFJ型的人是热情、友好、有责任心的人。他们重视和谐和传统，善于照顾他人，并且总是愿意为他人服务。他们是天生的组织者和协调者，总是能够创造一个温暖的环境。"
    },
    ENFJ: {
        name: "主人公型人格",
        description: "ENFJ型的人是热情、有洞察力、有同情心的人。他们重视他人的成长和发展，善于理解他人的感受，并且总是愿意帮助他人实现潜力。他们是天生的领导者和激励者，总是能够团结他人共同实现目标。"
    },
    ENTJ: {
        name: "指挥官型人格",
        description: "ENTJ型的人是自信、果断、有战略思维的人。他们重视效率和结果，善于领导和决策，并且总是能够实现自己的目标。他们是天生的领导者和规划者，总是能够带领团队取得成功。"
    }
};

// 开始测试
function startTest() {
    currentQuestion = 0;
    answers = [];
    updateQuestion();
    updateProgress();
    document.getElementById('prev-btn').disabled = true;
}

// 更新问题
function updateQuestion() {
    const question = questions[currentQuestion];
    document.getElementById('question-text').textContent = `Q${currentQuestion + 1}. ${question.text} ${question.options[0]} / ${question.options[1]}`;
    
    // 恢复选项默认状态
    const options = document.querySelectorAll('.option input');
    options.forEach(option => {
        option.checked = false;
    });
    
    // 如果有之前的答案，恢复它
    if (answers[currentQuestion]) {
        const savedAnswer = answers[currentQuestion];
        options.forEach(option => {
            if (option.value == savedAnswer) {
                option.checked = true;
            }
        });
    }
}

// 更新进度
function updateProgress() {
    document.getElementById('current-question').textContent = currentQuestion + 1;
    document.getElementById('total-questions').textContent = questions.length;
}

// 计算结果
function calculateResult() {
    const scores = {
        EI: 0,
        SN: 0,
        TF: 0,
        JP: 0
    };
    
    answers.forEach((answer, index) => {
        const question = questions[index];
        const value = parseInt(answer);
        
        if (question.type === 'EI') {
            scores.EI += value;
        } else if (question.type === 'SN') {
            scores.SN += value;
        } else if (question.type === 'TF') {
            scores.TF += value;
        } else if (question.type === 'JP') {
            scores.JP += value;
        }
    });
    
    // 确定类型
    let type = '';
    type += scores.EI > 15 ? 'E' : 'I';
    type += scores.SN > 15 ? 'N' : 'S';
    type += scores.TF > 15 ? 'F' : 'T';
    type += scores.JP > 15 ? 'P' : 'J';
    
    return {
        type: type,
        scores: scores
    };
}

// 显示结果
function showResult() {
    const result = calculateResult();
    const typeInfo = personalityTypes[result.type];
    
    // 更新结果页面
    document.getElementById('personality-type').textContent = result.type;
    document.getElementById('type-description').textContent = typeInfo.name;
    document.getElementById('personality-description').textContent = typeInfo.description;
    
    // 更新特质条
    updateTraitBar('ei-bar', result.scores.EI, 30);
    updateTraitBar('sn-bar', result.scores.SN, 30);
    updateTraitBar('tf-bar', result.scores.TF, 30);
    updateTraitBar('jp-bar', result.scores.JP, 30);
    
    // 更新特质值
    document.getElementById('ei-value').textContent = result.scores.EI > 15 ? 'E' : 'I';
    document.getElementById('sn-value').textContent = result.scores.SN > 15 ? 'N' : 'S';
    document.getElementById('tf-value').textContent = result.scores.TF > 15 ? 'F' : 'T';
    document.getElementById('jp-value').textContent = result.scores.JP > 15 ? 'P' : 'J';
    
    // 导航到结果页面
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
        if (page.id === 'result') {
            page.classList.add('active');
        }
    });
    
    // 更新导航链接状态
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
}

// 更新特质条
function updateTraitBar(elementId, score, max) {
    const percentage = (score / max) * 100;
    const bar = document.getElementById(elementId);
    bar.style.width = `${percentage}%`;
}

// 分享结果
function shareResult() {
    const type = document.getElementById('personality-type').textContent;
    const typeName = document.getElementById('type-description').textContent;
    
    const message = `我的MBTI性格类型是${type}(${typeName})，快来测试看看你的性格类型吧！`;
    
    if (navigator.share) {
        navigator.share({
            title: 'MBTI性格测试结果',
            text: message,
            url: window.location.href
        });
    } else {
        // 复制到剪贴板
        navigator.clipboard.writeText(message + ' ' + window.location.href)
            .then(() => {
                alert('结果已复制到剪贴板！');
            })
            .catch(err => {
                console.error('复制失败:', err);
                alert('复制失败，请手动复制结果。');
            });
    }
}

// 初始化测试控制
function initTestControls() {
    // 上一题按钮
    document.getElementById('prev-btn').addEventListener('click', () => {
        if (currentQuestion > 0) {
            currentQuestion--;
            updateQuestion();
            updateProgress();
            document.getElementById('prev-btn').disabled = currentQuestion === 0;
        }
    });
    
    // 下一题按钮
    document.getElementById('next-btn').addEventListener('click', () => {
        // 获取当前答案
        const selectedOption = document.querySelector('input[name="answer"]:checked');
        if (!selectedOption) {
            alert('请选择一个选项');
            return;
        }
        
        // 保存答案
        answers[currentQuestion] = selectedOption.value;
        
        // 检查是否是最后一题
        if (currentQuestion === questions.length - 1) {
            showResult();
        } else {
            currentQuestion++;
            updateQuestion();
            updateProgress();
            document.getElementById('prev-btn').disabled = false;
        }
    });
}

// 初始化网站
function init() {
    initNavigation();
    initTestControls();
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', init);