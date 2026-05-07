"use client";

import { useState, useCallback, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuth } from "@/context/auth-context";
import { mockApi } from "@/services/mock-api";
import { ALLOWED_FILE_TYPES, MAX_FILE_SIZE } from "@/utils/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload, X, Loader2, CheckCircle, ImageIcon } from "lucide-react";
import toast from "react-hot-toast";

const uploadSchema = z
  .object({
    title: z.string().min(1, "Title is required").max(100, "Title too long"),
    subject: z.string().min(1, "Subject is required"),
    description: z.string().max(500, "Description too long").optional(),
    startTime: z.string().min(1, "Start time is required"),
    endTime: z.string().min(1, "End time is required"),
    rotationDuration: z.coerce
      .number()
      .min(5, "Minimum 5 seconds")
      .max(300, "Maximum 300 seconds"),
  })
  .refine((data) => new Date(data.endTime) > new Date(data.startTime), {
    message: "End time must be after start time",
    path: ["endTime"],
  });

export default function UploadContentPage() {
  const { user } = useAuth();
  const [file, setFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);
  const [fileError, setFileError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(uploadSchema),
    defaultValues: {
      title: "",
      subject: "",
      description: "",
      startTime: "",
      endTime: "",
      rotationDuration: 30,
    },
  });

  const handleFileChange = useCallback((e) => {
    const selected = e.target.files?.[0];
    setFileError("");

    if (!selected) {
      setFile(null);
      setFilePreview(null);
      return;
    }

    if (!ALLOWED_FILE_TYPES.includes(selected.type)) {
      setFileError("Only JPG, PNG, and GIF files are allowed");
      setFile(null);
      setFilePreview(null);
      return;
    }

    if (selected.size > MAX_FILE_SIZE) {
      setFileError("File size must be less than 10MB");
      setFile(null);
      setFilePreview(null);
      return;
    }

    setFile(selected);
    const reader = new FileReader();
    reader.onloadend = () => setFilePreview(reader.result);
    reader.readAsDataURL(selected);
  }, []);

  const removeFile = useCallback(() => {
    setFile(null);
    setFilePreview(null);
    setFileError("");
  }, []);

  const onSubmit = async (data) => {
    if (!file) {
      setFileError("Please select a file to upload");
      return;
    }

    setIsSubmitting(true);
    try {
      await mockApi.uploadContent({
        ...data,
        file,
        teacherId: user.id,
        teacherName: user.name,
      });
      toast.success("Content uploaded successfully!");
      setUploadSuccess(true);
      reset();
      setFile(null);
      setFilePreview(null);
      setTimeout(() => setUploadSuccess(false), 3000);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Upload failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const subjects = useMemo(
    () => ["Mathematics", "Science", "English", "History", "Geography", "Biology", "Chemistry", "Physics", "Computer Science", "Art"],
    []
  );

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Upload Content</h2>
        <p className="text-muted-foreground">
          Submit new content for approval
        </p>
      </div>

      {uploadSuccess && (
        <div className="flex items-center gap-2 rounded-md bg-green-50 border border-green-200 p-3 text-sm text-green-700">
          <CheckCircle className="h-4 w-4" />
          Content uploaded successfully! It will be reviewed by the principal.
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Content Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                placeholder="Enter content title"
                {...register("title")}
                disabled={isSubmitting}
              />
              {errors.title && (
                <p className="text-xs text-destructive">{errors.title.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="subject">Subject *</Label>
              <select
                id="subject"
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                {...register("subject")}
                disabled={isSubmitting}
              >
                <option value="">Select a subject</option>
                {subjects.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              {errors.subject && (
                <p className="text-xs text-destructive">{errors.subject.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Brief description of the content"
                rows={3}
                {...register("description")}
                disabled={isSubmitting}
              />
              {errors.description && (
                <p className="text-xs text-destructive">{errors.description.message}</p>
              )}
            </div>

            {/* File Upload */}
            <div className="space-y-2">
              <Label>File Upload * (JPG, PNG, GIF - Max 10MB)</Label>
              {!filePreview ? (
                <label
                  htmlFor="file-upload"
                  className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
                >
                  <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    JPG, PNG, GIF (max 10MB)
                  </p>
                  <input
                    id="file-upload"
                    type="file"
                    accept=".jpg,.jpeg,.png,.gif"
                    className="hidden"
                    onChange={handleFileChange}
                    disabled={isSubmitting}
                  />
                </label>
              ) : (
                <div className="relative border rounded-lg p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={filePreview}
                    alt="Preview"
                    className="max-h-48 mx-auto rounded object-contain"
                  />
                  <div className="flex items-center justify-between mt-2 px-2">
                    <span className="text-xs text-muted-foreground truncate">
                      {file?.name}
                    </span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={removeFile}
                      disabled={isSubmitting}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
              {fileError && (
                <p className="text-xs text-destructive">{fileError}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startTime">Start Time *</Label>
                <Input
                  id="startTime"
                  type="datetime-local"
                  {...register("startTime")}
                  disabled={isSubmitting}
                />
                {errors.startTime && (
                  <p className="text-xs text-destructive">{errors.startTime.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="endTime">End Time *</Label>
                <Input
                  id="endTime"
                  type="datetime-local"
                  {...register("endTime")}
                  disabled={isSubmitting}
                />
                {errors.endTime && (
                  <p className="text-xs text-destructive">{errors.endTime.message}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="rotationDuration">Rotation Duration (seconds)</Label>
              <Input
                id="rotationDuration"
                type="number"
                min={5}
                max={300}
                {...register("rotationDuration")}
                disabled={isSubmitting}
              />
              {errors.rotationDuration && (
                <p className="text-xs text-destructive">
                  {errors.rotationDuration.message}
                </p>
              )}
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <Upload className="mr-2 h-4 w-4" />
                  Upload Content
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
