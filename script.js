document.addEventListener("DOMContentLoaded", function () {
    const introScreen = document.getElementById('intro-screen');
    const startBtn = document.getElementById('start-btn');
    const nameInput = document.getElementById('username-input');
    const greetingScreen = document.getElementById('greeting-screen');
    const finalWish = document.getElementById('final-wish'); 
    const audioMain = document.getElementById("AudioMain");
    const musicBtn = document.getElementById('music-control');
    const musicIcon = musicBtn.querySelector('i');

    const greetings = [
        `Chúc "người đàn ông Bách khoa" của chị em luôn vững vàng như chính những ngành học mình theo đuổi, áp lực mấy cũng không lùi, deadline dồn vẫn không bỏ cuộc. Chúc anh không chỉ giỏi chuyên môn, mà còn đủ bản lĩnh để theo đuổi điều mình tin, đủ trách nhiệm để bảo vệ những người bên cạnh, và đủ ấm áp để khiến những ngày xa nhà bớt lạnh.\n\nỞ giảng đường có thể là sinh viên miệt mài với bài tập, trong hoạt động tập thể có thể là người xắn tay làm việc không ngại khó và trong cuộc sống là chỗ dựa đáng tin cậy cho bạn bè, người thân. Dù ở vai trò nào, mong các bạn luôn giữ được tinh thần Bách khoa: mạnh mẽ, kỷ luật và không ngừng tiến về phía trước. Chúc anh luôn vững vàng không chỉ trong học tập, mà trong cả hành trình làm một người đàn ông trưởng thành.\n\nHAPPY BOY DAY`,
        
        `Người ta hay nói về sự mạnh mẽ, nhưng đôi khi mạnh mẽ nhất lại là việc âm thầm cố gắng mỗi ngày. Chúc "người đàn ông Bách khoa" luôn giữ được sự điềm tĩnh trước áp lực, sự kiên trì trước thử thách và sự tử tế trong cách đối xử với mọi người xung quanh. Không phải lúc nào cũng cần trở thành người nổi bật nhất, chỉ cần trở thành phiên bản đáng tin cậy nhất của chính mình. Chúc anh đủ bản lĩnh để đứng vững giữa những lần chênh vênh tuổi trẻ, đủ tự tin để theo đuổi con đường mình chọn, và đủ bao dung để lắng nghe, sẻ chia. Giữa giảng đường đầy công thức và những ngày chạy deadline, mong anh vẫn giữ được nụ cười và những ước mơ chưa từng tắt. Chúc anh luôn vững vàng không chỉ trong học tập, mà trong cả hành trình làm một người đàn ông trưởng thành.\n\nHAPPY BOY DAY`,
        
        `Có lẽ, điều làm nên một người đàn ông không phải là những lời nói lớn lao, mà là cách họ bước qua những ngày rất bình thường. Là những buổi lên lớp đúng giờ dù đêm trước còn thức đến sáng, là những lần im lặng gánh phần việc nặng hơn trong hoạt động chung, là những áp lực không phải lúc nào cũng kể ra nhưng vẫn tự mình tìm cách vượt qua. Nhân ngày đặc biệt này, chúc "người đàn ông Bách khoa" luôn giữ được sự bản lĩnh ấy, bản lĩnh của người dám chọn con đường khó, dám chịu trách nhiệm với lựa chọn của mình và không đổ lỗi cho hoàn cảnh. Chúc anh đủ vững vàng khi đối diện thử thách, đủ tỉnh táo khi đứng trước cơ hội, và đủ chân thành trong các mối quan hệ xung quanh. Giữa những bài tập phức tạp và những deadline chồng chất, mong anh vẫn giữ được mục tiêu dài hạn của mình không chỉ học để qua môn, mà học để xây nền tảng cho tương lai. Là sinh viên Bách khoa nơi đất khách, nhiều khi áp lực không chỉ đến từ giảng đường mà còn từ nỗi nhớ nhà, từ trách nhiệm với gia đình, từ kỳ vọng của chính bản thân. Nhưng chính trong những ngày như vậy, sự trưởng thành mới dần hình thành âm thầm nhưng chắc chắn. Chúc anh luôn vững vàng không chỉ trong học tập, mà trong cả hành trình làm một người đàn ông trưởng thành.\n\nHAPPY BOY DAY`
    ];
    function handleStart() {
        let name = nameInput.value.trim();   
        let randomIndex = Math.floor(Math.random() * greetings.length);
        let selectedGreeting = greetings[randomIndex];

        if (name) {
            selectedGreeting = selectedGreeting.replace(/\banh\b/g, `anh ${name}`);
        }  
        selectedGreeting = selectedGreeting.replace('HAPPY BOY DAY', '<span class="happy-text">💚 HAPPY BOY DAY 💚</span>');

        finalWish.innerHTML = selectedGreeting;

        introScreen.style.opacity = 0;
        setTimeout(() => {
            introScreen.style.display = 'none';
            greetingScreen.classList.remove('hidden');
            audioMain.volume = 1.0;
            audioMain.play().then(() => {
                musicBtn.classList.remove('hidden');
            }).catch(() => {
                musicBtn.classList.remove('hidden');
                musicIcon.className = 'fas fa-volume-mute';
            });
        }, 500);
    }

    startBtn.addEventListener('click', handleStart);
    nameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleStart();
    });

    musicBtn.addEventListener('click', function() {
        if (audioMain.paused) {
            audioMain.play();
            musicIcon.className = 'fas fa-volume-up'; 
        } else {
            audioMain.pause();
            musicIcon.className = 'fas fa-volume-mute'; 
        }
    });
});