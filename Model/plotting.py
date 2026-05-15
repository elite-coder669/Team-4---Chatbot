import re
import matplotlib.pyplot as plt

with open("./logs/training.log") as f:
    lines = f.readlines()

train = [(int(m.group(1)), float(m.group(2))) 
         for l in lines 
         if (m := re.search(r"Iter (\d+): Train loss ([\d.]+)", l))]

val   = [(int(m.group(1)), float(m.group(2))) 
         for l in lines 
         if (m := re.search(r"Iter (\d+): Val loss ([\d.]+)", l))]

plt.plot(*zip(*train), label="train")
plt.plot(*zip(*val),   label="val")
plt.legend()
plt.savefig("loss_curve.png")