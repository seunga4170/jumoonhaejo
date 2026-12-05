// 홈과 마이페이지가 같은 브라우저 저장소를 사용합니다.
const myPageStorage = {
  userId: null,
  get key() {
    return this.userId ? `jumoonhaejo:myPage:${this.userId}` : "jumoonhaejo:myPage";
  },
  read() {
    const defaults = {
      nickname: "", goal: null, weights: {}, meals: {}, savingsGoal: 0,
      deposits: [], addresses: [], defaultAddress: null, favorites: [], reorderItems: []
    };
    try {
      return { ...defaults, ...JSON.parse(localStorage.getItem(this.key)) };
    } catch {
      return defaults;
    }
  },
  write(state) {
    try {
      localStorage.setItem(this.key, JSON.stringify(state));
      return true;
    } catch {
      return false;
    }
  }
};
