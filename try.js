 <form onSubmit={handleSubmit(onSubmit)}>
            {step === 1 && (
              <div>
                <div className="flex flex-col md:flex-row gap-6 mb-6">
                  <div className="w-full input-container">
                    <Label className="text-sm font-medium mb-2">
                      Username <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      className="w-full"
                      placeholder="Enter username"
                      {...register("username", {
                        required: "Please provide a username",
                        minLength: {
                          value: 3,
                          message: "Username must be at least 3 characters",
                        },
                      })}
                    />
                    {errors.username && (
                      <div className="error-container">
                        <span className="text-[12px] text-destructive">
                          {errors.username.message}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="w-full input-container">
                    <Label className="text-sm font-medium mb-2">
                      User Email <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      className="w-full"
                      type="email"
                      placeholder="Enter email"
                      {...register("userEmail", {
                        required: "Please provide an email",
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: "Invalid email address",
                        },
                      })}
                    />
                    {errors.userEmail && (
                      <div className="error-container">
                        <span className="text-[12px] text-destructive">
                          {errors.userEmail.message}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col md:flex-row gap-6 mb-6">
                  <div className="w-full input-container">
                    <Label className="text-sm font-medium mb-2">
                      Password <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      className="w-full"
                      type="password"
                      placeholder="Enter password"
                      {...register("password", {
                        required: "Please provide a password",
                        minLength: {
                          value: 8,
                          message: "Password must be at least 8 characters",
                        },
                      })}
                    />
                    {errors.password && (
                      <div className="error-container">
                        <span className="text-[12px] text-destructive">
                          {errors.password.message}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="w-full input-container">
                    <Label className="text-sm font-medium mb-2">
                      User Phone Number <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      className="w-full"
                      type="tel"
                      placeholder="Enter phone number"
                      {...register("userPhone", {
                        required: "Please provide a phone number",
                        minLength: {
                          value: 10,
                          message: "Phone number must be at least 10 digits",
                        },
                      })}
                    />
                    {errors.userPhone && (
                      <div className="error-container">
                        <span className="text-[12px] text-destructive">
                          {errors.userPhone.message}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col md:flex-row gap-6 mb-6">
                  <div className="w-full input-container">
                    <Label className="text-sm font-medium mb-2">
                      Company Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      className="w-full"
                      placeholder="Enter company name"
                      {...register("companyName", {
                        required: "Please provide a company name",
                      })}
                    />
                    {errors.companyName && (
                      <div className="error-container">
                        <span className="text-[12px] text-destructive">
                          {errors.companyName.message}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="w-full input-container">
                    <Label className="text-sm font-medium mb-2">
                      Agent Type <span className="text-destructive">*</span>
                    </Label>
                    <Controller
                      name="agentType"
                      control={control}
                      rules={{ required: "Please select agent type" }}
                      render={({ field }) => (
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select agent type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="individual">Individual</SelectItem>
                            <SelectItem value="corporate">Corporate</SelectItem>
                            <SelectItem value="partner">Partner</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />
                    {errors.agentType && (
                      <div className="error-container">
                        <span className="text-[12px] text-destructive">
                          {errors.agentType.message}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col md:flex-row gap-6 mb-6">
                  <div className="w-full input-container">
                    <Label className="text-sm font-medium mb-2">
                      Contact Person <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      className="w-full"
                      placeholder="Enter contact person name"
                      {...register("contactPerson", {
                        required: "Please provide a contact person name",
                      })}
                    />
                    {errors.contactPerson && (
                      <div className="error-container">
                        <span className="text-[12px] text-destructive">
                          {errors.contactPerson.message}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="w-full input-container">
                    <Label className="text-sm font-medium mb-2">
                      Contact Email <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      className="w-full"
                      type="email"
                      placeholder="Enter contact email"
                      {...register("contactEmail", {
                        required: "Please provide a contact email",
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: "Invalid email address",
                        },
                      })}
                    />
                    {errors.contactEmail && (
                      <div className="error-container">
                        <span className="text-[12px] text-destructive">
                          {errors.contactEmail.message}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="w-full mb-6 input-container">
                  <Label className="text-sm font-medium mb-2">
                    Contact Mobile <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    className="w-full"
                    type="tel"
                    placeholder="Enter contact mobile"
                    {...register("contactMobile", {
                      required: "Please provide a contact mobile",
                      minLength: {
                        value: 10,
                        message: "Mobile number must be at least 10 digits",
                      },
                    })}
                  />
                  {errors.contactMobile && (
                    <div className="error-container">
                      <span className="text-[12px] text-destructive">
                        {errors.contactMobile.message}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <div className="w-full mb-6 input-container">
                  <Label className="text-sm font-medium mb-2">
                    Address <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    className="w-full"
                    placeholder="Enter address"
                    {...register("address", {
                      required: "Please provide an address",
                    })}
                  />
                  {errors.address && (
                    <div className="error-container">
                      <span className="text-[12px] text-destructive">
                        {errors.address.message}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col md:flex-row gap-6 mb-6">
                  <div className="w-full input-container">
                    <Label className="text-sm font-medium mb-2">
                      City <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      className="w-full"
                      placeholder="Enter city"
                      {...register("city", {
                        required: "Please provide a city",
                      })}
                    />
                    {errors.city && (
                      <div className="error-container">
                        <span className="text-[12px] text-destructive">
                          {errors.city.message}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="w-full input-container">
                    <Label className="text-sm font-medium mb-2">
                      Country <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      className="w-full"
                      placeholder="Enter country"
                      {...register("country", {
                        required: "Please provide a country",
                      })}
                    />
                    {errors.country && (
                      <div className="error-container">
                        <span className="text-[12px] text-destructive">
                          {errors.country.message}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="w-full mb-6 input-container">
                  <Label className="text-sm font-medium mb-2">
                    Postal Code <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    className="w-full"
                    placeholder="Enter postal code"
                    {...register("postalCode", {
                      required: "Please provide a postal code",
                    })}
                  />
                  {errors.postalCode && (
                    <div className="error-container">
                      <span className="text-[12px] text-destructive">
                        {errors.postalCode.message}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <div className="flex flex-col md:flex-row gap-6 mb-6">
                  <div className="w-full input-container">
                    <Label className="text-sm font-medium mb-2">
                      Bank Account Number <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      className="w-full"
                      placeholder="Enter account number"
                      {...register("bankAccountNumber", {
                        required: "Please provide a bank account number",
                      })}
                    />
                    {errors.bankAccountNumber && (
                      <div className="error-container">
                        <span className="text-[12px] text-destructive">
                          {errors.bankAccountNumber.message}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="w-full input-container">
                    <Label className="text-sm font-medium mb-2">
                      Bank Account Type <span className="text-destructive">*</span>
                    </Label>
                    <Controller
                      name="bankAccountType"
                      control={control}
                      rules={{ required: "Please select account type" }}
                      render={({ field }) => (
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select account type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="savings">Savings</SelectItem>
                            <SelectItem value="current">Current</SelectItem>
                            <SelectItem value="business">Business</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />
                    {errors.bankAccountType && (
                      <div className="error-container">
                        <span className="text-[12px] text-destructive">
                          {errors.bankAccountType.message}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col md:flex-row gap-6 mb-6">
                  <div className="w-full input-container">
                    <Label className="text-sm font-medium mb-2">
                      Bank Currency Type <span className="text-destructive">*</span>
                    </Label>
                    <Controller
                      name="bankCurrencyType"
                      control={control}
                      rules={{ required: "Please select currency" }}
                      render={({ field }) => (
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select currency" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="USD">USD</SelectItem>
                            <SelectItem value="EUR">EUR</SelectItem>
                            <SelectItem value="GBP">GBP</SelectItem>
                            <SelectItem value="INR">INR</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />
                    {errors.bankCurrencyType && (
                      <div className="error-container">
                        <span className="text-[12px] text-destructive">
                          {errors.bankCurrencyType.message}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="w-full input-container">
                    <Label className="text-sm font-medium mb-2">
                      Bank IBAN Number (Optional)
                    </Label>
                    <Input
                      className="w-full"
                      placeholder="Enter IBAN number"
                      {...register("bankIbanNumber")}
                    />
                  </div>
                </div>

                <div className="flex flex-col md:flex-row gap-6 mb-6">
                  <div className="w-full input-container">
                    <Label className="text-sm font-medium mb-2">
                      Bank SWIFT Code <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      className="w-full"
                      placeholder="Enter SWIFT code"
                      {...register("bankSwiftCode", {
                        required: "Please provide a SWIFT code",
                        minLength: {
                          value: 8,
                          message: "SWIFT code must be at least 8 characters",
                        },
                      })}
                    />
                    {errors.bankSwiftCode && (
                      <div className="error-container">
                        <span className="text-[12px] text-destructive">
                          {errors.bankSwiftCode.message}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="w-full input-container">
                    <Label className="text-sm font-medium mb-2">
                      Bank Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      className="w-full"
                      placeholder="Enter bank name"
                      {...register("bankName", {
                        required: "Please provide a bank name",
                      })}
                    />
                    {errors.bankName && (
                      <div className="error-container">
                        <span className="text-[12px] text-destructive">
                          {errors.bankName.message}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between pt-4">
              {step > 1 && (
                <Button type="button" variant="outline" onClick={prevStep}>
                  Previous
                </Button>
              )}
              {step < 3 ? (
                <Button type="button" onClick={nextStep} className="ml-auto">
                  Next
                </Button>
              ) : (
                <Button type="submit" className="ml-auto">
                  Submit
                </Button>
              )}
            </div>
          </form>

