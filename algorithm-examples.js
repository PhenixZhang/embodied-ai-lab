// Small deterministic NumPy calculations. No fitted models, hardware interfaces or remote requests.
const exampleBodies={
geometry:`# 反投影，再将相机系中的齐次点变换到基座系。长度单位为 mm。
du = PARAM
K = np.array([[600., 0, 320], [0, 600, 240], [0, 0, 1]])
T = np.array([[0., -1, 0, 100], [1, 0, 0, 20],
              [0, 0, 1, 50], [0, 0, 0, 1]])
def lift(u, z):
    pc = np.linalg.solve(K, [u, 240, 1]) * z
    return (T @ np.r_[pc, 1.])[:3]

for z in (300, 900):
    delta = lift(320 + du, z) - lift(320, z)
    np.testing.assert_allclose(delta, [0, z*du/600, 0], atol=1e-9)
    print(z, "mm, base shift", delta)`,
repr:`# 相似度顺序为正样本、难负样本、普通负样本。
s = np.array([0.8, PARAM, 0.2])
tau = 0.1
logits = s / tau
p = np.exp(logits - np.logaddexp.reduce(logits))
grad = (p - np.array([1., 0, 0])) / tau
print("p_positive, loss", p[0], -np.log(p[0]))
print("dL/ds", grad)
assert abs(grad.sum()) < 1e-10`,
data:`# 比较实际采样频率与理论期望。
alpha = PARAM
size = np.array([900., 100.])
p = size**alpha
p /= p.sum()
rng = np.random.default_rng(42)
batches = rng.multinomial(64, p, size=10000)
print("expected per batch", 64*p)
print("observed per batch", batches.mean(axis=0))
assert (batches.sum(axis=1) == 64).all()`,
bc:`# 网格搜索验证单点回归的最优解。
p = PARAM / 100
actions = np.array([-30., 30.])
prob = np.array([1-p, p])
u = np.linspace(-30, 30, 601)
loss = ((u[:, None] - actions)**2) @ prob
pred = prob @ actions
print("mean, mse", pred, loss.min())
print("in obstacle", abs(pred) <= 10)
assert np.isclose(u[loss.argmin()], pred)`,
flow:`# 三步动作块，最后一步是 padding。MSE 只按有效元素归一化。
t = PARAM
A = np.array([[.8, .2], [.6, -.1], [0., 0.]])
eps = np.array([[-.6, .4], [.1, .5], [.3, .3]])
valid = np.array([True, True, False])
x = (1-t)*eps + t*A
u = A - eps
pred = np.zeros_like(x)  # 用零预测检查损失，不代表模型输出
loss = np.mean((pred[valid] - u[valid])**2)
print("first input, target", x[0,0], u[0,0])
print("masked mse", loss)
np.testing.assert_allclose(x + (1-t)*u, A)`,
noise:`# 检查噪声构造与从真实噪声反推干净动作的恒等式。
abar = PARAM
A = np.array([.8, .2])
eps = np.array([-.6, .4])
x = np.sqrt(abar)*A + np.sqrt(1-abar)*eps
def reconstruct(pred):
    return (x - np.sqrt(1-abar)*pred) / np.sqrt(abar)
np.testing.assert_allclose(reconstruct(eps), A)
print("first input, target", x[0], eps[0])
print("error with +0.01 noise bias", reconstruct(eps+.01)-A)`,
token:`# 验证两侧边界和分箱误差，假设输入已归一化。
A = np.array([PARAM, -1., 0., 1.])
B = 16
ids = np.floor((A+1)*B/2).astype(int).clip(0, B-1)
decoded = 2*(ids+.5)/B - 1
print("bins", ids)
print("reconstructed", decoded)
assert np.max(np.abs(decoded-A)) <= 1/B + 1e-9`,
rl:`# 固定价值估计，只看策略提取时的优势权重。
beta = PARAM
adv = np.arange(-2., 3.)
w = np.exp(np.minimum(beta*adv, np.log(100.)))
p = w / w.sum()
ess = 1 / (p @ p)
logp = np.log([.1, .3, .4, .2, .5])
print("max weight fraction, ESS", p.max(), ess)
print("weighted NLL", -np.mean(w*logp))
assert 1-1e-9 <= ess <= len(p)+1e-9`,
skills:`# 两个技能的语言相关性和状态可行性。
lang = np.array([.8, .2])
value = np.array([PARAM, .8])
scores = lang * value
best = np.flatnonzero(np.isclose(scores, scores.max()))
print("scores", scores)
print("top candidates", np.array(["grasp", "look"])[best])`,
world:`# 给定两条候选的终态距离与动作能量，比较首选和最优的差距。
weight = PARAM
pred_dist = np.array([.1, .4])
true_dist = np.array([.5, .3])  # 另设的仿真真值示例
energy = np.array([1., .25])
pred = pred_dist**2 + weight*energy
actual = true_dist**2 + weight*energy
best = np.flatnonzero(np.isclose(pred, pred.min()))
print("predicted cost", pred)
print("regret of top choices", actual[best] - actual.min())`,
control:`# 两个独立奇异方向，展示阻尼对小奇异值的影响。
lam = PARAM
J = np.diag([1., .05])
dx = np.array([.01, .01])
dq = np.linalg.solve(J.T @ J + lam**2*np.eye(2), J.T @ dx)
gain = np.diag(J) / (np.diag(J)**2 + lam**2)
np.testing.assert_allclose(dq, gain*dx)
print("joint step", dq)
print("tracking error", dx-J@dq)`,
timing:`# 比较当前请求和整组请求，单位为 ms。
latency = np.array([PARAM, 60, 80, 85, 120, 260, 300])
period = 1000 / 20
buffer = 4
wait = np.maximum(0, latency-buffer*period)
steps = np.ceil(latency/period).astype(int)
print("wait, steps", wait[0], steps[0])
print("illustrative P95", np.percentile(wait, 95))
assert np.all((wait > 0) == (steps > buffer))`,
sim:`# 来自本站 MuJoCo 工坊的两条固定动作记录，单位 mm。
n = PARAM
normal = np.array([62.034, 122.034, 182.034, 242.034, 302.034])
slick = np.array([95.532, 154.81, 215.054, 274.983, 335.005])
print("centers", normal[n-1], slick[n-1])
print("difference", slick[n-1]-normal[n-1])
print("displacement per push", np.diff(np.r_[0., slick]))`,
eval:`# 每行代表同一初态。配对重采样估计差值区间，假设各行独立。
lost = PARAM
counts = [32-lost, 2+lost, lost, 16-lost]
pairs = np.repeat([[1,1], [0,1], [1,0], [0,0]], counts, axis=0)
delta = pairs[:,1] - pairs[:,0]
rng = np.random.default_rng(42)
boot = rng.choice(delta, size=(10000,len(delta))).mean(axis=1)
print("gain count, loss rate", counts[1], lost/32)
print("delta, bootstrap 95%", delta.mean(), np.quantile(boot,[.025,.975]))
np.testing.assert_allclose(pairs.sum(axis=0), [32,34])`
}
function algorithmCode(topic,value){
 const key=topic.method||topic.id
 return 'import numpy as np\n\n'+exampleBodies[key].replace('PARAM',String(value))+'\n'
}
function algorithmExample(){
 return `<details class="kCode"><summary>用 NumPy 复算</summary><p>在安装了 NumPy 的 Python 3 环境运行。代码会跟随上面的参数变化。</p>
 <pre><code id="exampleText"></code></pre>
 <div class="kButtons"><button class="secondary" id="copyExample">${icon('copy',16)}复制代码</button><button class="secondary" id="saveExample">${icon('download',16)}下载 .py</button></div></details>`
}
