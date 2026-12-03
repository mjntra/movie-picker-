// Pengujian: semua emoji membuka halaman hasil yang sama dengan membawa nama mood.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const context = { document: { querySelectorAll: () => [] } };
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(__dirname, "../script.js"), "utf8"), context);
for (const mood of ["senang", "kesal", "sedih", "menangis"]) {
    test(mood + " membuka halaman hasil dengan nama mood", () => {
        assert.equal(context.alamatHalaman(mood), "senang/index.html?mood=" + mood);
    });
}
test("mood yang tidak dikenal tidak membuka halaman", () => {
    assert.equal(context.alamatHalaman("bingung"), null);
});
