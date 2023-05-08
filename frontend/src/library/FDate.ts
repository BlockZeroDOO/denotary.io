const regExp = /(\w)\1*/g;

export class FDate extends Date {
  get Y() { return this.getFullYear(); }
  get M() { return this.getMonth(); }
  get D() { return this.getDate(); }
  get h() { return this.getHours(); }
  get m() { return this.getMinutes(); }
  get s() { return this.getSeconds(); }
  get i() { return this.getMilliseconds(); }

  format(format: string) {
    return format.replace(regExp, (val) => {
      const char = val[0];
      if (char in this)
        return ('0'.repeat(val.length) + (this as any)[char]).slice(-val.length);
      return val;
    });
  }

  static makeFormatter(format = 'hh:mm:ss DD.MM.YYYY') {
    return this.format.bind(this, format);
  }

  static format(format = 'hh:mm:ss DD.MM.YYYY', date: string | number | Date = new Date()) {
    const fdate = new this(date);
    return fdate.format(format);
  }
}