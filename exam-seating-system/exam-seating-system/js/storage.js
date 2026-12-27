const Store = {
  KEY: 'ess.data',
  error: '',
  load() {
    this.error = '';
    try {
      const raw = localStorage.getItem(this.KEY);
      if (raw === null) {
        const data = makeSampleData();
        this.save(data);
        return data;
      }
      const data = JSON.parse(raw);
      const ok = data && ['students', 'halls', 'exams', 'invigilators', 'allocations']
        .every(k => Array.isArray(data[k]));
      if (!ok) throw new Error('bad shape');
      return data;
    } catch (e) {
      // Do not overwrite: the saved data may still be recoverable.
      this.error = 'Saved data could not be read. Showing sample data; nothing was overwritten.';
      return makeSampleData();
    }
  },
  save(data) {
    try {
      localStorage.setItem(this.KEY, JSON.stringify(data));
      return true;
    } catch (e) {
      this.error = 'Could not save. Browser storage is full or blocked.';
      return false;
    }
  }
};
